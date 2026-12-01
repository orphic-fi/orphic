/**
 * Junior's HLP leg: one HyperCore step per tick, toward a target size, never past what exits need.
 *
 * The leg is the HlpAdapter (an ERC-4626 junior holds). Money walks a fixed path, one step per call because each
 * Core step takes seconds to land and the adapter refuses the next step (and refuses to be valued) for 5 minutes:
 *
 *   grow:    junior -> adapter (deposit, EVM) -> Core spot (toCore) -> perp (toPerp, standard accounts only) -> HLP
 *   shrink:  HLP -> perp/spot (fromHlp, after HLP's 4-day lock) -> spot (toSpot, standard only) -> EVM (toEvm) -> junior (redeem)
 *
 * Pure: every number is an input. Rules, in order:
 *   1. Nothing while a step is in the air, while settle is due or about to be, or before the adapter's Core account
 *      exists (an unactivated account strands bridged USDC; activation is a one-off owner step).
 *   2. Target = maxFraction of junior's deployable book, but never more than leaves liquid venues able to pay every
 *      pending exit, and zero if under minSize (fixed costs eat a small leg) or if HLP's rate is below the best lending
 *      rate. Between those, an edge under minEdge keeps what is there and adds nothing (hysteresis).
 *   3. Shrinking takes the step closest to junior first, so money already on its way home finishes the trip.
 *      Growing does the same toward HLP. A shrink never takes HLP below the $5 floor Hyperliquid requires of a
 *      partial withdraw; that floor stays in HLP and stays valued.
 */

export type HlpMode = "unified" | "standard" | "unknown";

export interface HlpInputs {
  now: number; // unix seconds
  flightEnds: number; // adapter.flightEnds
  activated: boolean; // adapter's Core account exists
  mode: HlpMode; // adapter's Core account abstraction
  adapterIdle: bigint; // USDC on the adapter on HyperEVM
  spot: bigint; // Core spot USDC, 6 decimals
  perp: bigint; // Core perp withdrawable, 6 decimals
  equity: bigint; // HLP equity, 6 decimals
  lockedUntil: number; // HLP lock end, unix seconds
  juniorIdle: bigint;
  reserve: bigint; // what junior keeps idle (reserveFor)
  felixAssets: bigint;
  felixWithdrawable: bigint;
  hlAssets: bigint; // HyperLend
  hlWithdrawable: bigint;
  pendingExitOwed: bigint; // every pending exit at today's price
  settleAt: number; // when settle next becomes callable (lastSettle + interval)
  hlpRate: number; // conservative HLP rate (min of reported and realised), fraction
  lendRate: number; // best of Felix and HyperLend, fraction
}

export interface HlpParams {
  maxFraction: number; // 0.35
  minSize: bigint; // smallest leg worth its fixed costs
  minEdge: number; // HLP must beat lending by this much to add (0.03 = 3 points)
  minStep: bigint; // smallest step worth a transaction
  floor: bigint; // 5 USDC Hyperliquid floor for a partial withdraw
  feeMargin: bigint; // left on spot for the Core -> EVM fee
  settleGuardSecs: number; // no new step this close before settle opens
  flightSecs: number; // the adapter's FLIGHT
}

export type HlpStep =
  | { kind: "hold"; reason: string }
  | { kind: "fund"; amount: bigint; fromFelix: bigint; reason: string } // junior.execute: [felix.withdraw], approve, adapter.deposit
  | { kind: "toCore" | "toPerp" | "toHlp" | "fromHlp" | "toSpot" | "toEvm"; amount: bigint; reason: string }
  | { kind: "redeem"; amount: bigint; reason: string }; // adapter.withdraw(amount) to junior

export interface HlpPlan {
  step: HlpStep;
  leg: bigint; // adapterIdle + spot + perp + equity
  target: bigint;
}

const fmt = (v: bigint) => `${(Number(v) / 1e6).toFixed(2)} USDC`;
const pct = (r: number) => `${(r * 100).toFixed(2)}%`;
const min = (a: bigint, b: bigint) => (a < b ? a : b);
const max = (a: bigint, b: bigint) => (a > b ? a : b);

export function hlpTarget(i: HlpInputs, p: HlpParams): { target: bigint; why: string } {
  const leg = i.adapterIdle + i.spot + i.perp + i.equity;
  const book = i.juniorIdle + i.felixAssets + i.hlAssets + leg;
  const deployable = book > i.reserve ? book - i.reserve : 0n;
  if (i.hlpRate < i.lendRate) return { target: 0n, why: `HLP ${pct(i.hlpRate)} below lending ${pct(i.lendRate)}` };
  let target = BigInt(Math.floor(Number(deployable) * p.maxFraction));
  // Exits: what stays outside HLP must cover every pending exit, since HLP can take 4 days plus the steps to return.
  const cap = deployable > i.pendingExitOwed ? deployable - i.pendingExitOwed : 0n;
  if (target > cap) target = cap;
  if (i.hlpRate - i.lendRate < p.minEdge && target > leg) target = leg; // keep, do not add
  if (target < p.minSize) return { target: 0n, why: `target ${fmt(target)} under the ${fmt(p.minSize)} minimum` };
  return { target, why: `${p.maxFraction * 100}% of ${fmt(deployable)} deployable, HLP ${pct(i.hlpRate)} vs lending ${pct(i.lendRate)}` };
}

export function planHlp(i: HlpInputs, p: HlpParams): HlpPlan {
  const leg = i.adapterIdle + i.spot + i.perp + i.equity;
  const hold = (reason: string, target = leg): HlpPlan => ({ step: { kind: "hold", reason }, leg, target });

  if (i.now < i.flightEnds) return hold(`step in flight until ${new Date(i.flightEnds * 1000).toISOString()}`);
  if (i.now >= i.settleAt - p.settleGuardSecs) return hold("settle due or about to be: no Core step until it lands");
  const { target, why } = hlpTarget(i, p);
  if (!i.activated) return hold(target > 0n ? `adapter's Core account not activated (owner step); target would be ${fmt(target)}` : `not activated; ${why}`, target);
  const unlocked = i.now >= i.lockedUntil;

  // Shrink: everything above target, closest-to-junior step first.
  if (leg > target + p.minStep || (target === 0n && leg - min(leg, i.equity) >= p.minStep)) {
    const why2 = target === 0n ? `unwinding (${why})` : `shrinking ${fmt(leg)} toward ${fmt(target)}`;
    if (i.adapterIdle >= p.minStep) return { step: { kind: "redeem", amount: i.adapterIdle, reason: `${why2}: return ${fmt(i.adapterIdle)} to junior` }, leg, target };
    if (i.spot >= p.minStep + p.feeMargin) {
      const amt = i.spot - p.feeMargin;
      return { step: { kind: "toEvm", amount: amt, reason: `${why2}: bridge ${fmt(amt)} home` }, leg, target };
    }
    if (i.perp >= p.minStep) return { step: { kind: "toSpot", amount: i.perp, reason: `${why2}: perp to spot` }, leg, target };
    const need = leg - target;
    const fromVault = min(need, i.equity > p.floor ? i.equity - p.floor : 0n);
    if (fromVault >= p.minStep) {
      if (!unlocked) return hold(`${why2}: HLP locked until ${new Date(i.lockedUntil * 1000).toISOString()}`, target);
      return { step: { kind: "fromHlp", amount: fromVault, reason: `${why2}: withdraw ${fmt(fromVault)} from HLP` }, leg, target };
    }
    if (target === 0n && i.equity > 0n) return hold(`unwound down to the ${fmt(i.equity)} HLP floor`, target);
  }

  // Grow (or finish a trip toward HLP): furthest-along step first.
  const toVault = (amt: bigint, src: string): HlpPlan =>
    amt >= p.floor
      ? { step: { kind: "toHlp", amount: amt, reason: `deposit ${fmt(amt)} from ${src} into HLP (${why})` }, leg, target }
      : hold(`${fmt(amt)} on ${src} is under the ${fmt(p.floor)} HLP minimum`, target);
  if (target > 0n) {
    if (i.perp >= p.floor) return toVault(i.perp, "perp");
    if (i.spot >= p.floor) {
      if (i.mode === "unified") return toVault(i.spot, "spot");
      if (i.mode === "standard") return { step: { kind: "toPerp", amount: i.spot, reason: `move ${fmt(i.spot)} spot to perp for HLP` }, leg, target };
      return hold("adapter account mode unknown: not moving spot", target);
    }
    if (i.adapterIdle >= p.minStep) return { step: { kind: "toCore", amount: i.adapterIdle, reason: `bridge ${fmt(i.adapterIdle)} to Core (${why})` }, leg, target };
    if (target > leg + p.minStep) {
      const want = target - leg;
      const spare = i.juniorIdle > i.reserve ? i.juniorIdle - i.reserve : 0n;
      const fromFelix = want > spare ? min(want - spare, i.felixWithdrawable) : 0n;
      const amount = min(want, spare + fromFelix);
      if (amount >= max(p.minStep, p.floor)) return { step: { kind: "fund", amount, fromFelix, reason: `fund the leg with ${fmt(amount)} toward ${fmt(target)} (${why})` }, leg, target };
      return hold(`want ${fmt(want)} more in HLP but only ${fmt(amount)} free`, target);
    }
  }
  return hold(target === 0n ? why : `at target: leg ${fmt(leg)}, target ${fmt(target)} (${why})`, target);
}
