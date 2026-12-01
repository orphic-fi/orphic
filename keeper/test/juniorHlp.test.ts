import { describe, expect, it } from "vitest";
import { planHlp, hlpTarget, type HlpInputs, type HlpParams } from "../src/engine/juniorHlp.js";

const U = (n: number) => BigInt(Math.round(n * 1e6));
const NOW = 2_000_000_000;
const P: HlpParams = { maxFraction: 0.35, minSize: U(50), minEdge: 0.03, minStep: U(1), floor: U(5), feeMargin: U(1.05), settleGuardSecs: 1800, flightSecs: 300 };
const base = (o: Partial<HlpInputs> = {}): HlpInputs => ({
  now: NOW,
  flightEnds: 0,
  activated: true,
  mode: "unified",
  adapterIdle: 0n,
  spot: 0n,
  perp: 0n,
  equity: 0n,
  lockedUntil: 0,
  juniorIdle: U(10),
  reserve: U(10),
  felixAssets: U(1000),
  felixWithdrawable: U(1000),
  hlAssets: 0n,
  hlWithdrawable: 0n,
  pendingExitOwed: 0n,
  settleAt: NOW + 3 * 86400,
  hlpRate: 0.17,
  lendRate: 0.04,
  ...o,
});

describe("hlpTarget", () => {
  it("is 35% of the deployable book", () => {
    expect(hlpTarget(base(), P).target).toBe(U(350));
  });
  it("is zero when HLP pays less than lending", () => {
    expect(hlpTarget(base({ hlpRate: 0.03 }), P).target).toBe(0n);
  });
  it("is zero under the minimum size (today's $11 junior)", () => {
    expect(hlpTarget(base({ juniorIdle: U(11), reserve: U(5), felixAssets: 0n, felixWithdrawable: 0n }), P).target).toBe(0n);
  });
  it("leaves room outside HLP for every pending exit", () => {
    expect(hlpTarget(base({ pendingExitOwed: U(800) }), P).target).toBe(U(200));
  });
  it("keeps but does not add when the edge is thin", () => {
    expect(hlpTarget(base({ hlpRate: 0.05, equity: U(100) }), P).target).toBe(U(100));
  });
});

describe("planHlp", () => {
  it("funds the leg from Felix when junior has no spare idle", () => {
    const { step } = planHlp(base(), P);
    expect(step).toMatchObject({ kind: "fund", amount: U(350), fromFelix: U(350) });
  });
  it("walks toward HLP one step at a time, furthest along first (unified account)", () => {
    expect(planHlp(base({ adapterIdle: U(350) }), P).step).toMatchObject({ kind: "toCore", amount: U(350) });
    expect(planHlp(base({ spot: U(350) }), P).step).toMatchObject({ kind: "toHlp", amount: U(350) });
  });
  it("goes through perp on a standard account, and holds when the mode is unknown", () => {
    expect(planHlp(base({ spot: U(350), mode: "standard" }), P).step).toMatchObject({ kind: "toPerp", amount: U(350) });
    expect(planHlp(base({ perp: U(350), mode: "standard" }), P).step).toMatchObject({ kind: "toHlp", amount: U(350) });
    expect(planHlp(base({ spot: U(350), mode: "unknown" }), P).step.kind).toBe("hold");
  });
  it("holds at target", () => {
    const r = planHlp(base({ equity: U(350), felixAssets: U(650), felixWithdrawable: U(650) }), P);
    expect(r.step.kind).toBe("hold");
    expect(r.target).toBe(U(350));
  });
  it("does nothing while a step is in flight, near settle, or before activation", () => {
    expect(planHlp(base({ flightEnds: NOW + 10 }), P).step.kind).toBe("hold");
    expect(planHlp(base({ settleAt: NOW + 600 }), P).step.kind).toBe("hold");
    expect(planHlp(base({ settleAt: NOW - 60 }), P).step.kind).toBe("hold");
    const r = planHlp(base({ activated: false }), P);
    expect(r.step.kind).toBe("hold");
    expect((r.step as { reason: string }).reason).toMatch(/not activated/);
  });
  it("unwinds when exits need the money, respecting the lock and the $5 floor", () => {
    const i = base({ equity: U(350), felixAssets: U(650), felixWithdrawable: U(650), pendingExitOwed: U(990), lockedUntil: NOW + 3600 });
    expect(planHlp(i, P).step.kind).toBe("hold"); // locked
    const s = planHlp({ ...i, lockedUntil: NOW - 1 }, P).step;
    expect(s).toMatchObject({ kind: "fromHlp", amount: U(345) }); // all but the floor
  });
  it("brings money home closest-to-junior first, leaving the bridge fee on spot", () => {
    const i = base({ hlpRate: 0.01, spot: U(100), adapterIdle: U(20), equity: U(5) });
    expect(planHlp(i, P).step).toMatchObject({ kind: "redeem", amount: U(20) });
    expect(planHlp({ ...i, adapterIdle: 0n }, P).step).toMatchObject({ kind: "toEvm", amount: U(100) - U(1.05) });
    expect(planHlp({ ...i, adapterIdle: 0n, spot: U(1.05) }, P).step.kind).toBe("hold"); // only the floor and fee dust left
  });
  it("brings a half-finished trip home when the target falls to zero", () => {
    expect(planHlp(base({ hlpRate: 0.01, perp: U(50), mode: "standard" }), P).step).toMatchObject({ kind: "toSpot", amount: U(50) });
  });
});
