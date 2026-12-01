// plan11b: replace the first HLP adapter (0x473e...0AE1, share price broken by the activation dollar) with the fixed one.
// Run from keeper/: node scripts/makePlan11b.mjs  -> web/public/ops/plan11b.json
import { readFileSync, writeFileSync } from "node:fs";
import { createPublicClient, http, parseAbi, encodeFunctionData, encodeDeployData, getContractAddress, toFunctionSelector, encodeAbiParameters } from "viem";
const c = createPublicClient({ transport: http("https://rpc.hyperliquid.xyz/evm") });
const J = "0xF293D890De6755aB40B8cbD60872aa00351796CE", USDC = "0xb88339CB7199b77E23DB6E890353E22632Ba630f";
const HLP = "0xdfc24b077bc1425AD1DEA75bCB6f8158E10Df303", CDW = "0x6B9E773128f453f5c2C60935Ee2DE2CBc5390A24";
const OLD = "0x473e2B09202cC9f917BD307a5bC38BC1dE300AE1", DEPLOYER = "0x2DBE1Ba83084dAF698Acea79CBAfe0493f42FecC";
const art = JSON.parse(readFileSync("../contracts/out/HlpAdapter.sol/HlpAdapter.json", "utf8"));
const nonce = await c.getTransactionCount({ address: DEPLOYER });
const NEW = getContractAddress({ from: DEPLOYER, nonce: BigInt(nonce) });
const ja = parseAbi(["function vaults(uint256) view returns (address)", "function vaultsLength() view returns (uint256)", "function removeVault(uint256 i)", "function addVault(address)", "function setApprovalRule(address token, address spender, bool allowed)", "function setRule(address target, bytes4 selector, bool allowed, uint256 receiverOffset)", "function multicall(bytes[] data) returns (bytes[])", "function isVault(address) view returns (bool)"]);
const n = Number(await c.readContract({ address: J, abi: ja, functionName: "vaultsLength" }));
let oldIdx = -1;
for (let i = 0; i < n; i++) if ((await c.readContract({ address: J, abi: ja, functionName: "vaults", args: [BigInt(i)] })).toLowerCase() === OLD.toLowerCase()) oldIdx = i;
if (oldIdx < 0) throw new Error("old adapter not in junior");
const MAX = 2n ** 256n - 1n;
const sel = (s) => toFunctionSelector("function " + s);
const rules = [["deposit(uint256,address)", 32n, "deposit, receiver at 32"], ["redeem(uint256,address,address)", 32n, "redeem, receiver at 32"], ["withdraw(uint256,address,address)", 32n, "withdraw, receiver at 32"], ["toCore(uint256)", MAX, "toCore"], ["toPerp(uint64)", MAX, "toPerp"], ["toSpot(uint64)", MAX, "toSpot"], ["toHlp(uint64)", MAX, "toHlp"], ["fromHlp(uint64)", MAX, "fromHlp"], ["toEvm(uint256)", MAX, "toEvm"]];
const enc = (fn, args) => encodeFunctionData({ abi: ja, functionName: fn, args });
const calls = [
  [enc("removeVault", [BigInt(oldIdx)]), `removeVault(${oldIdx}) (the old adapter; junior holds none of its shares)`],
  [enc("setApprovalRule", [USDC, OLD, false]), "setApprovalRule(USDC, old adapter, false)"],
  [enc("addVault", [NEW]), "addVault(new adapter)"],
  [enc("setApprovalRule", [USDC, NEW, true]), "setApprovalRule(USDC, new adapter, true)"],
  ...rules.map(([s, off, l]) => [enc("setRule", [NEW, sel(s), true, off]), `setRule(new adapter, ${l})`]),
];
const multicall = enc("multicall", [calls.map((x) => x[0])]);
const word = (v) => encodeAbiParameters([{ type: "uint256" }], [v]);
const addr = (a) => encodeAbiParameters([{ type: "address" }], [a]);
const plan = {
  name: "Junior v1.2: HLP leg v2 (fixed share price), deploy, swap in, activate",
  deployer: DEPLOYER, chainId: 999, script: "keeper/scripts/makePlan11b.mjs",
  verify: [
    { label: "new adapter exists on HyperCore (run a minute after step 4)", to: "0x0000000000000000000000000000000000000810", data: addr(NEW), expect: word(1n) },
    { label: "old adapter no longer a junior vault", to: J, data: enc("isVault", [OLD]), expect: word(0n) },
    { label: "new adapter reports 0 before any shares (activation dollar ignored)", to: NEW, data: "0x01e1d114", expect: word(0n) },
  ],
  steps: [
    { title: "create HlpAdapter v2", what: "Deploys the fixed HLP leg: no share price until junior's first deposit, 6 extra share decimals, first deposit at least 1 USDC. Same access rules as v1. Over 2M gas: big blocks on first, off after.", to: null, data: encodeDeployData({ abi: art.abi, bytecode: art.bytecode.object, args: [USDC, J, HLP] }), value: "0x0", gas: "0x2dc6c0", contractName: "HlpAdapter", predictedAddress: NEW, arguments: [USDC, J, HLP],
      readbacks: [{ label: "adapter.junior == junior v1.2", to: "$created", data: "0xeab77ac9", expect: addr(J) }, { label: "adapter.hlp == HLP vault", to: "$created", data: "0x3a568474", expect: addr(HLP) }, { label: "adapter.decimals == 12", to: "$created", data: "0x313ce567", expect: word(12n) }] },
    { title: `multicall x${calls.length} on junior: swap the old leg for the new one`, what: "Removes the old adapter (junior holds none of its shares, so nothing moves) and its USDC approval, then adds the new adapter with the same nine allowed calls. Moves no money.", to: J, data: multicall, value: "0x0", gas: "0xf4240", calls: calls.map((x) => "call " + x[1]),
      readbacks: [{ label: "junior.isVault(new) == true", to: J, data: enc("isVault", [NEW]), expect: word(1n) }, { label: "junior.isVault(old) == false", to: J, data: enc("isVault", [OLD]), expect: word(0n) }, { label: `junior.vaultsLength == ${n}`, to: J, data: "0x82af54c9", expect: word(BigInt(n)) }] },
    { title: "approve 2 USDC to Circle's CoreDepositWallet", what: "For the one-time activation of the new adapter's HyperCore account. Exactly 2 USDC.", to: USDC, data: encodeFunctionData({ abi: parseAbi(["function approve(address,uint256)"]), args: [CDW, 2_000_000n] }), value: "0x0", gas: "0x186a0",
      readbacks: [{ label: "allowance == 2 USDC", to: USDC, data: encodeFunctionData({ abi: parseAbi(["function allowance(address,address) view returns (uint256)"]), args: [DEPLOYER, CDW] }), expect: word(2_000_000n) }] },
    { title: "activate the new adapter on HyperCore (depositFor 2 USDC)", what: "Creates the new adapter's HyperCore account. Hyperliquid keeps 1 USDC as the account fee; the other 1 USDC lands on the adapter and becomes junior's with junior's first deposit.", to: CDW, data: encodeFunctionData({ abi: parseAbi(["function depositFor(address recipient, uint256 amount, uint32 destinationDex)"]), args: [NEW, 2_000_000n, 4294967295] }), value: "0x0", gas: "0x30d40", readbacks: [] },
  ],
};
writeFileSync("../web/public/ops/plan11b.json", JSON.stringify(plan, null, 2) + "\n");
console.log("nonce", nonce, "new", NEW, "oldIdx", oldIdx, "vaults", n, "calls", calls.length);
