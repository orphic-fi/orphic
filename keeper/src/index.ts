import type { Hex, PublicClient } from "viem";
import { hasPlaceholders, isWeeklyCloseWindow, loadConfig, loadDotEnv, parseArgs, type RunOptions, type SeniorConfig } from "./config.js";
import { loadMorphoData, makePublicClient, type FetchLike } from "./data/morpho.js";
import { fetchHyperlend } from "./data/hyperlend.js";
import { loadStateFixture, readVaultState } from "./data/state.js";
import { decide, proposeAllocation } from "./engine/allocate.js";
import { buildPlan, validatePlan } from "./exec/plan.js";
import { executePlan, weeklyClose, type ExecContext } from "./exec/send.js";
import type { TxSigner } from "./exec/signer.js";
import { accrueSenior, distributeRouter, juniorWeekly, readJuniorStatus, syncSenior, type JuniorCtx } from "./exec/junior.js";
import { rotateJunior } from "./exec/juniorRotate.js";
import { stepJuniorHlp } from "./exec/juniorHlp.js";
import { readSpend, recordSpend, spentSince } from "./exec/spend.js";
import { sampleOrphPrice } from "./data/orph.js";
import { checkSeniorDrift } from "./exec/drift.js";
import { bookApy, humanSummary, writeReport, type RunReport } from "./report.js";
import type { ExecutionResult, HyperlendRate, VaultState } from "./types.js";

export interface RunDeps {
  fetchFn?: FetchLike;
  client?: PublicClient | null;
  /** Who signs privileged calls. Circuit's wallet on Circuit; built from AGENT_PRIVATE_KEY on GitHub when absent. */
  signer?: TxSigner;
  /** Where log lines go. console.log by default; the Circuit agent routes them to agent.log. */
  log?: (line: string) => void;
}

export async function run(opts: RunOptions, cfg: SeniorConfig = loadConfig(opts.configPath), deps: RunDeps = {}): Promise<RunReport> {
  const log = deps.log ?? ((l: string) => console.log(l));
  const runAt = opts.now.toISOString();
  const mode = opts.dryRun ? "dry-run" : "live";
  const warnings: string[] = [];
  const placeholders = hasPlaceholders(cfg);

  log(`orphic keeper tick ${runAt} [${mode}]`);
  if (placeholders.length) log(`config has placeholder addresses (${placeholders.join(", ")}): on-chain vault reads disabled`);

  // RPC client is optional in dry-run (fixture state) but used for the market fallback when reachable.
  let client: PublicClient | undefined;
  if (deps.client === null) {
    warnings.push("RPC disabled for this run");
  } else if (deps.client) {
    client = deps.client;
  } else {
    try {
      client = makePublicClient(opts.rpcUrl);
    } catch (err) {
      warnings.push(`no RPC client: ${(err as Error).message}`);
    }
  }
  const fetchFn = deps.fetchFn ?? fetch;

  // Rule 1: live market data with on-chain fallback.
  const targetMarketIds = cfg.targets.filter((t) => t.key !== "felix" && t.key !== "idle").map((t) => t.key as Hex);
  const morpho = await loadMorphoData(cfg, { client, fetchFn, marketIds: targetMarketIds });
  warnings.push(...morpho.warnings);

  // HyperLend: data only, for the dashboard.
  let hyperlend: HyperlendRate[] = [];
  try {
    hyperlend = await fetchHyperlend(cfg.hyperlendApi, fetchFn);
  } catch (err) {
    warnings.push(`HyperLend fetch failed: ${(err as Error).message}`);
  }

  // Gas price: chain when reachable, config otherwise.
  let gasPriceGwei = cfg.economics.fallbackGasPriceGwei;
  let gasPriceSource: "chain" | "config" = "config";
  if (client) {
    try {
      gasPriceGwei = Number(await client.getGasPrice()) / 1e9;
      gasPriceSource = "chain";
    } catch (err) {
      warnings.push(`gas price read failed: ${(err as Error).message}`);
    }
  }

  // Rule 2: current allocation.
  let state: VaultState;
  if (placeholders.length === 0 && client) {
    state = await readVaultState(cfg, client, morpho.markets.filter((m) => targetMarketIds.includes(m.id)));
  } else if (opts.fixturePath) {
    state = loadStateFixture(opts.fixturePath, cfg);
  } else {
    throw new Error("vault not deployed (placeholder addresses) and no --fixture given; cannot compute current allocation");
  }

  // Senior config drift: report only, never fix.
  let drift: RunReport["drift"];
  try {
    drift = await checkSeniorDrift(cfg, client, log);
  } catch (err) {
    drift = { checked: false, alerts: [], note: `drift check failed: ${(err as Error).message}` };
    warnings.push(drift.note);
  }

  // Rules 3 to 5.
  const proposal = proposeAllocation({ cfg, markets: morpho.markets, felix: morpho.felix, state });
  const { plan, notes: planNotes } = buildPlan(cfg, state, proposal);
  validatePlan(cfg, state, plan);
  const nowTs = Math.floor(opts.now.getTime() / 1000);
  const spentTodayUsd = spentSince(opts.opsDir ? readSpend(opts.opsDir) : [], nowTs - 24 * 3600);
  const decision = decide({ cfg, proposal, plan, hypePriceUsd: morpho.hypePriceUsd, gasPriceGwei, spentTodayUsd });

  const ctx: ExecContext = { cfg, dryRun: opts.dryRun, opsDir: opts.opsDir, state, markets: morpho.markets, client, signer: deps.signer, agentPrivateKey: opts.agentPrivateKey, log };

  // Rule 6.
  let execution: ExecutionResult[] = [];
  let error: string | undefined;
  try {
    if (decision.move) {
      execution = await executePlan(ctx, plan);
      if (!opts.dryRun && opts.opsDir) recordSpend(opts.opsDir, { ts: nowTs, what: "senior", costUsd: decision.totalCostUsd, note: decision.reason });
    }
    else {
      log(`HOLD: ${decision.reason}`);
      if (plan.length) await executePlan({ ...ctx, dryRun: true }, plan).then(() => undefined);
    }
  } catch (err) {
    error = (err as Error).message;
    log(`execution error: ${error}`);
  }

  // Junior: hourly syncSenior after the allocation step, plus cover status for the report.
  const jctx: JuniorCtx = {
    cfg,
    dryRun: opts.dryRun,
    client,
    signer: deps.signer,
    agentPrivateKey: opts.agentPrivateKey,
    seniorTotalAssetsFallback: state.totalAssets,
    nowTs: BigInt(Math.floor(opts.now.getTime() / 1000)),
    log,
  };
  let juniorSync: RunReport["juniorSync"];
  let juniorAccrue: RunReport["juniorAccrue"];
  let juniorStatus: RunReport["juniorStatus"];
  // Daily nudge first, so a sync in the same tick sees the freshly minted fee shares.
  try {
    juniorAccrue = await accrueSenior(jctx);
  } catch (err) {
    juniorAccrue = { called: false, note: `accrue failed: ${(err as Error).message}` };
    log(juniorAccrue.note);
  }
  try {
    const d = await distributeRouter(jctx);
    if (d.called) log(`router: ${d.note}`);
  } catch (err) {
    log(`distribute failed: ${(err as Error).message}`);
  }
  try {
    juniorSync = await syncSenior(jctx);
  } catch (err) {
    juniorSync = { called: false, note: `syncSenior failed: ${(err as Error).message}` };
    log(juniorSync.note);
  }
  try {
    juniorStatus = await readJuniorStatus(jctx);
  } catch (err) {
    juniorStatus = { enabled: true, note: `junior status read failed: ${(err as Error).message}` };
    warnings.push(juniorStatus.note);
  }
  // Junior settle runs on the first tick after the contract allows it (lastSettle + 7d - 1h), whatever the hour: the
  // seed settle happened on a Sunday evening, so a Sunday-midnight-only window would skip a week. juniorWeekly is a
  // read until settle is due; when due it recalls junior's Felix position and settles.
  let juniorWeeklyResult: RunReport["juniorWeekly"];
  try {
    juniorWeeklyResult = await juniorWeekly(jctx);
  } catch (err) {
    juniorWeeklyResult = { checked: false, note: `junior weekly failed: ${(err as Error).message}` };
    log(juniorWeeklyResult.note);
  }
  // Retired juniors: settle only, so exits queued there are priced and can be claimed. No rotation, sync or recall
  // beyond what juniorWeekly does before settling.
  for (const legacy of cfg.juniorLegacy ?? []) {
    try {
      const r = await juniorWeekly({ ...jctx, cfg: { ...cfg, junior: legacy, juniorVenues: undefined } });
      log(`legacy junior ${legacy}: ${r.note}`);
      if (r.warning) warnings.push(`legacy junior ${legacy}: ${r.warning}`);
    } catch (err) {
      warnings.push(`legacy junior ${legacy} weekly failed: ${(err as Error).message}`);
    }
  }
  // Junior rotation: Felix vs HyperLend by rate net of gas, reserve kept idle. Skipped on a settle tick, where the
  // recall before settle takes precedence (the next hourly tick redeploys).
  let juniorIdle: RunReport["juniorIdle"];
  let juniorHlp: RunReport["juniorHlp"];
  if (opts.weekly || juniorWeeklyResult?.settleDue) {
    juniorIdle = { checked: false, action: "skipped", note: "settle tick: rotation deferred to the next hour" };
  } else {
    try {
      const gasCostUsdPerAction = 300_000 * gasPriceGwei * 1e-9 * morpho.hypePriceUsd;
      // The lender venue exists on junior v1.2 only; never offer it to an older junior, whose allowlist would refuse it.
      const hlCfg = cfg.juniorVenues?.hyperlend;
      const hl = hlCfg && hlCfg.junior.toLowerCase() === cfg.junior.toLowerCase() ? hlCfg : undefined;
      const dailyCap = cfg.economics.dailyCostCapUsd ?? 0;
      const spentNow = spentSince(opts.opsDir ? readSpend(opts.opsDir) : [], nowTs - 24 * 3600);
      // HLP leg first: a "fund" step takes its USDC (from idle or Felix) before the rotation looks at the book.
      try {
        juniorHlp = await stepJuniorHlp({ ...jctx, log, felixRate: morpho.felix.netApy, gasCostUsdPerAction, hyperlend: hl }, cfg.juniorVenues?.hlp, fetchFn, nowTs);
      } catch (err) {
        juniorHlp = { checked: false, action: "skipped", note: `junior HLP step failed: ${(err as Error).message}` };
        warnings.push(juniorHlp.note);
      }
      juniorIdle = await rotateJunior({ ...jctx, log, felixRate: morpho.felix.netApy, gasCostUsdPerAction, hyperlend: hl, marginFactor: cfg.economics.marginFactor, dailyCostLeftUsd: dailyCap > 0 ? Math.max(0, dailyCap - spentNow) : undefined });
      if (juniorIdle.action === "move" && juniorIdle.txHashes?.length && juniorIdle.plan && opts.opsDir) recordSpend(opts.opsDir, { ts: nowTs, what: "junior", costUsd: juniorIdle.plan.costUsd, note: juniorIdle.plan.reason });
    } catch (err) {
      juniorIdle = { checked: false, action: "skipped", note: `junior rotation failed: ${(err as Error).message}` };
      warnings.push(juniorIdle.note);
    }
  }

  // ORPH price record (Uniswap v4 has no on-chain TWAP). Never sends anything. Needs a disk for the sample log.
  let orphPrice: RunReport["orphPrice"];
  if (!opts.opsDir) {
    orphPrice = { enabled: false, sampleCount: 0, note: "no ops dir; price sampling is the GitHub keeper's job" };
  } else try {
    const res = await sampleOrphPrice({ cfg, opsDir: opts.opsDir, client, hypeUsd: morpho.hypePriceUsd, nowTs: Math.floor(opts.now.getTime() / 1000), log });
    orphPrice = res.result;
    warnings.push(...res.warnings);
  } catch (err) {
    orphPrice = { enabled: true, sampleCount: 0, note: `ORPH price sample failed: ${(err as Error).message}` };
    warnings.push(orphPrice.note);
  }

  // Rule 7.
  let weekly: RunReport["weeklyClose"];
  const weeklyDue = opts.weekly || isWeeklyCloseWindow(opts.now);
  if (weeklyDue) {
    try {
      weekly = await weeklyClose(ctx);
    } catch (err) {
      weekly = { emissionsSold: 0, note: `weekly close failed: ${(err as Error).message}` };
    }
  }

  // Rule 8.
  const partial: Omit<RunReport, "summary"> = {
    version: 1,
    runAt,
    mode,
    weekly: weeklyDue,
    inputs: {
      markets: morpho.markets,
      felix: morpho.felix,
      hyperlend,
      hypePriceUsd: morpho.hypePriceUsd,
      hypePriceSource: morpho.hypePriceSource,
      gasPriceGwei,
      gasPriceSource,
      state,
      warnings,
    },
    proposal,
    plan,
    planNotes,
    decision,
    execution,
    weeklyClose: weekly,
    juniorSync,
    juniorAccrue,
    juniorStatus,
    juniorIdle,
    juniorHlp,
    juniorWeekly: juniorWeeklyResult,
    orphPrice,
    drift,
    alerts: drift?.alerts ?? [],
    bookApy: bookApy(proposal),
    error,
  };
  const report: RunReport = { ...partial, summary: humanSummary(partial) };
  log("");
  for (const line of report.summary) log(line);
  if (opts.opsDir) {
    const path = writeReport(opts.opsDir, report);
    log(`report written to ${path}`);
  }
  return report;
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop()!);
if (isMain) {
  loadDotEnv();
  const opts = parseArgs(process.argv.slice(2));
  run(opts)
    .then((r) => {
      // Exit 2 on config drift so the Action shows red even when everything else succeeded.
      if (r.alerts.length) process.exit(2);
      process.exit(r.error || r.execution.some((e) => e.status === "failed") ? 1 : 0);
    })
    .catch((err) => {
      console.error(`keeper failed: ${(err as Error).message}`);
      process.exit(1);
    });
}
