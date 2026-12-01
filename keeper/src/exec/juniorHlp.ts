/**
 * Junior's HLP leg executor: reads the adapter, its HyperCore account and HLP from the chain and Hyperliquid's info
 * API, asks planHlp for one step, and sends it as junior.execute calls (the only path the contract gives the agent).
 * Runs hourly before the Felix/HyperLend rotation, so a "fund" step takes its USDC first and the rotation sees what
 * is left.
 */
import { encodeFunctionData, encodeAbiParameters, decodeAbiParameters, parseAbi, type Address, type Hex } from "viem";
import { juniorAbi } from "../abi/junior.js";
import { planHlp, type HlpInputs, type HlpMode, type HlpParams, type HlpPlan } from "../engine/juniorHlp.js";
import { readIdleInputs } from "./juniorDeploy.js";
import { readJuniorInputs, type JuniorRotateCtx } from "./juniorRotate.js";
import { sendCall } from "./send.js";
import type { FetchLike } from "../data/morpho.js";

export const HLP_VAULT = "0xdfc24b077bc1425ad1dea75bcb6f8158e10df303" as Address;
const SETTLE_INTERVAL = 7 * 86400 - 3600;
const CORE_USER_EXISTS = "0x0000000000000000000000000000000000000810" as Address;
const INFO = "https://api.hyperliquid.xyz/info";

const adapterAbi = parseAbi([
  "function flightEnds() view returns (uint256)",
  "function FLIGHT() view returns (uint256)",
  "function idle() view returns (uint256)",
  "function deposit(uint256 assets, address receiver) returns (uint256)",
  "function withdraw(uint256 assets, address receiver, address owner) returns (uint256)",
  "function toCore(uint256 amount)",
  "function toPerp(uint64 usd)",
  "function toSpot(uint64 usd)",
  "function toHlp(uint64 usd)",
  "function fromHlp(uint64 usd)",
  "function toEvm(uint256 amount)",
]);
const erc20 = parseAbi(["function approve(address spender, uint256 amount) returns (bool)"]);
const erc4626 = parseAbi(["function withdraw(uint256 assets, address receiver, address owner) returns (uint256)"]);

export interface HlpVenue {
  junior: Address;
  adapter: Address;
  maxFraction: number;
  minSizeUsdc: number;
  minEdge: number;
}

export interface JuniorHlpResult {
  checked: boolean;
  action: "hold" | "move" | "skipped";
  plan?: HlpPlan;
  inputs?: Record<string, number | string | boolean>;
  txHashes?: Hex[];
  note: string;
}

type Fetch = FetchLike;

async function info<T>(body: object, fetchFn: Fetch): Promise<T> {
  const res = await fetchFn(INFO, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`Hyperliquid info ${res.status}`);
  return (await res.json()) as T;
}

const usd6 = (s: string | number | undefined) => BigInt(Math.floor(Number(s ?? 0) * 1e6));

/** HLP rate, conservative: the lower of Hyperliquid's reported apr and the 30-day realised return annualised. */
export async function readHlpRate(fetchFn: Fetch): Promise<{ rate: number; apr: number; realised: number | null }> {
  const d = await info<{ apr: number; portfolio: [string, { accountValueHistory: [number, string][]; pnlHistory: [number, string][] }][] }>({ type: "vaultDetails", vaultAddress: HLP_VAULT }, fetchFn);
  const month = d.portfolio.find(([k]) => k === "month")?.[1];
  let realised: number | null = null;
  if (month && month.accountValueHistory.length > 1) {
    const av = month.accountValueHistory.map(([, v]) => Number(v));
    const pnl = month.pnlHistory.map(([, v]) => Number(v));
    const days = Math.max(1, (month.accountValueHistory[av.length - 1]![0] - month.accountValueHistory[0]![0]) / 86_400_000);
    const avg = av.reduce((a, b) => a + b, 0) / av.length;
    realised = avg > 0 ? ((pnl[pnl.length - 1]! - pnl[0]!) / avg) * (365 / days) : null;
  }
  return { rate: realised === null ? Math.min(d.apr, 0) : Math.min(d.apr, realised), apr: d.apr, realised };
}

export async function readHlpInputs(ctx: JuniorRotateCtx, venue: HlpVenue, fetchFn: Fetch, nowTs: number): Promise<HlpInputs & { hlpApr: number; hlpRealised: number | null }> {
  const c = ctx.client!;
  const a = venue.adapter;
  const junior = ctx.cfg.junior as Address;
  const [flightEnds, adapterIdle, lastSettle, existsRaw, j, idleIn, spot, perps, equities, mode, rate] = await Promise.all([
    c.readContract({ address: a, abi: adapterAbi, functionName: "flightEnds" }),
    c.readContract({ address: a, abi: adapterAbi, functionName: "idle" }),
    c.readContract({ address: junior, abi: juniorAbi, functionName: "lastSettle" }),
    c.call({ to: CORE_USER_EXISTS, data: encodeAbiParameters([{ type: "address" }], [a]) }),
    readJuniorInputs(ctx),
    readIdleInputs(ctx),
    info<{ balances: { coin: string; total: string }[] }>({ type: "spotClearinghouseState", user: a }, fetchFn),
    info<{ withdrawable: string }>({ type: "clearinghouseState", user: a }, fetchFn),
    info<{ vaultAddress: string; equity: string; lockedUntilTimestamp?: number }[]>({ type: "userVaultEquities", user: a }, fetchFn),
    info<string>({ type: "userAbstraction", user: a }, fetchFn).catch(() => "unknown"),
    readHlpRate(fetchFn),
  ]);
  const activated = existsRaw.data ? decodeAbiParameters([{ type: "bool" }], existsRaw.data)[0] : false;
  const mine = equities.find((e) => e.vaultAddress.toLowerCase() === HLP_VAULT);
  // "default" is an account that never chose a mode: separate spot and perp balances. HLP's own account reports
  // "default" and holds its USDC on perp; the adapter after activation reports "default" with spot 1, perp 0.
  const m: HlpMode = mode === "unifiedAccount" ? "unified" : mode === "standard" || mode === "disabled" || mode === "default" ? "standard" : "unknown";
  return {
    now: nowTs,
    flightEnds: Number(flightEnds),
    activated,
    mode: m,
    adapterIdle,
    spot: usd6(spot.balances.find((b) => b.coin === "USDC")?.total),
    perp: usd6(perps.withdrawable),
    equity: usd6(mine?.equity),
    lockedUntil: mine?.lockedUntilTimestamp ? Math.floor(mine.lockedUntilTimestamp / 1000) : 0,
    juniorIdle: j.idle,
    reserve: j.reserve,
    felixAssets: j.felixAssets,
    felixWithdrawable: j.felixWithdrawable,
    hlAssets: j.hlAssets,
    hlWithdrawable: j.hlWithdrawable,
    pendingExitOwed: idleIn.owedToMaturing,
    settleAt: Number(lastSettle) + SETTLE_INTERVAL,
    hlpRate: rate.rate,
    lendRate: Math.max(j.felixRate, j.hlRate),
    hlpApr: rate.apr,
    hlpRealised: rate.realised,
  };
}

export const HLP_DEFAULTS = { minStep: 1_000_000n, floor: 5_000_000n, feeMargin: 1_050_000n, settleGuardSecs: 1800, flightSecs: 300 };

function calls(ctx: JuniorRotateCtx, venue: HlpVenue, plan: HlpPlan): { target: Address; data: Hex; label: string }[] {
  const s = plan.step;
  const a = venue.adapter;
  const junior = ctx.cfg.junior as Address;
  if (s.kind === "hold") return [];
  const amt = (Number(s.amount) / 1e6).toFixed(2);
  switch (s.kind) {
    case "fund": {
      const out: { target: Address; data: Hex; label: string }[] = [];
      if (s.fromFelix > 0n) {
        const felix = ctx.cfg.felix.address as Address;
        out.push({ target: felix, data: encodeFunctionData({ abi: erc4626, functionName: "withdraw", args: [s.fromFelix, junior, junior] }), label: `withdraw ${(Number(s.fromFelix) / 1e6).toFixed(2)} USDC from Felix for HLP` });
      }
      out.push({ target: ctx.cfg.usdc as Address, data: encodeFunctionData({ abi: erc20, functionName: "approve", args: [a, s.amount] }), label: `approve ${amt} USDC to the HLP leg` });
      out.push({ target: a, data: encodeFunctionData({ abi: adapterAbi, functionName: "deposit", args: [s.amount, junior] }), label: `deposit ${amt} USDC into the HLP leg` });
      return out;
    }
    case "redeem":
      return [{ target: a, data: encodeFunctionData({ abi: adapterAbi, functionName: "withdraw", args: [s.amount, junior, junior] }), label: `return ${amt} USDC from the HLP leg to junior` }];
    case "toCore":
    case "toEvm":
      return [{ target: a, data: encodeFunctionData({ abi: adapterAbi, functionName: s.kind, args: [s.amount] }), label: `${s.kind} ${amt} USDC` }];
    default:
      return [{ target: a, data: encodeFunctionData({ abi: adapterAbi, functionName: s.kind, args: [s.amount] }), label: `${s.kind} ${amt} USDC` }];
  }
}

/** Hourly: one step of the HLP leg. */
export async function stepJuniorHlp(ctx: JuniorRotateCtx, venue: HlpVenue | undefined, fetchFn: Fetch, nowTs: number): Promise<JuniorHlpResult> {
  const log = ctx.log ?? (() => undefined);
  if (!venue) return { checked: false, action: "skipped", note: "no HLP leg configured for this junior" };
  if (venue.junior.toLowerCase() !== (ctx.cfg.junior as string).toLowerCase()) return { checked: false, action: "skipped", note: "HLP leg belongs to another junior" };
  if (!ctx.client) return { checked: false, action: "skipped", note: "no RPC client" };
  const i = await readHlpInputs(ctx, venue, fetchFn, nowTs);
  const params: HlpParams = { maxFraction: venue.maxFraction, minSize: BigInt(Math.round(venue.minSizeUsdc * 1e6)), minEdge: venue.minEdge, ...HLP_DEFAULTS };
  const plan = planHlp(i, params);
  const n = (v: bigint) => Number(v) / 1e6;
  const inputs = { legUsdc: n(plan.leg), targetUsdc: n(plan.target), adapterIdle: n(i.adapterIdle), spot: n(i.spot), perp: n(i.perp), equity: n(i.equity), lockedUntil: i.lockedUntil, mode: i.mode, activated: i.activated, hlpRate: i.hlpRate, hlpApr: i.hlpApr, lendRate: i.lendRate };
  if (plan.step.kind === "hold") {
    log(`junior HLP: hold (${plan.step.reason})`);
    return { checked: true, action: "hold", plan, inputs, note: plan.step.reason };
  }
  const steps = calls(ctx, venue, plan);
  const verb = `${plan.step.reason}: ${steps.map((s) => s.label).join("; ")}`;
  if (ctx.dryRun) {
    log(`junior HLP: would ${verb} (dry-run)`);
    return { checked: true, action: "move", plan, inputs, note: `dry-run: would ${verb}` };
  }
  const hashes: Hex[] = [];
  for (const s of steps) {
    const calldata = encodeFunctionData({ abi: juniorAbi, functionName: "execute", args: [s.target, s.data] });
    hashes.push(await sendCall(ctx, ctx.cfg.junior as Address, calldata, `junior.execute: ${s.label}`));
  }
  log(`junior HLP: ${verb}; sent ${hashes.join(", ")}`);
  return { checked: true, action: "move", plan, inputs, txHashes: hashes, note: verb };
}
