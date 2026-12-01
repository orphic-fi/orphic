# Orphic FACTS.md

Verified Saturday 7 November 2026, about 17:30 ET, by reading state directly from the chains with `cast` (Foundry 1.5.1) and from the Morpho and HyperLend APIs. Every address below was read back on-chain unless marked **unverified**. HyperEVM RPC used: `https://rpc.hyperliquid.xyz/evm` (chain id 999, latest block 50,663,139 at time of reading). Where a bytecode hash is quoted, it is `keccak256` of the runtime code and was compared against the same contract on Ethereum (publicnode) or Base.

## 0. Live deployment (HyperEVM, 8 Nov 2026, read back on-chain)

All signed by Cashout from 0x2DBE through the signer page, 23 transactions in total, about 0.001 HYPE of gas.

| Contract | Address | Block |
|---|---|---|
| Senior, Morpho Vault V2 "Orphic Senior USDC" (osUSDC) | 0x3F7382bd8BFC6C548CAa2D7B4dfCe628B12A9759 | 50747831 |
| MorphoMarketV1AdapterV2 (senior to Morpho markets) | 0x7b00b45e77afe7e07a2C9910FF9c5CE538386fb1 | 50747953 |
| MorphoVaultV1Adapter (senior to Felix USDC v1.1, liquidity adapter) | 0x0cdfdbC51744Ba1ed88bB8752098105fb43f37AC | 50748014 |
| Junior, JuniorVault (ojUSDC) | 0x20D5F4f78858D257eA047EB5F47773E361697F2E | 50748319 |
| FeeRouter | 0xC2d2C5e56798Bfd0EEc67EEC12ddC2b521b1aA37 | 50748502 (approx) |

Roles: senior owner and curator 0x9EDfDc92A46adbfa7b6189295376bEF4599c5F29 (MetaMask account, Safe later); allocators 0x2DBE and the Rotator key 0xC772F0ea992236dA71Fa30b8899D71B680866956; junior and router owner 0x2DBE1Ba83084dAF698Acea79CBAfe0493f42FecC; junior agent and router keeper 0xC772; treasury 0xba08A51bb1BB49E9840Eb55511E8880F95306A40.

Senior state: management fee 158548959/s (0.5% a year) to junior, maxRate 63419583967/s, liquidity adapter Felix, absolute caps 425k on both adapters, relative caps 100%, 12 curator functions at timelock 259200 (3 days), setIsAllocator at 0.
Junior state: seeded (1 USDC dead shares), depositCap 5,000 USDC (was 75k, lowered 9 Nov 04:0x UTC, plan5), walletCap 10k, 4 markets, 2 vaults (Felix, senior), deposits open since the live test.
Live test (same day): 316 USDC into senior (all in Felix), 80 USDC into junior, 0.000001 ojUSDC exit queued for 16 Nov 00:00 UTC. seniorSupplyBase synced at 316 shares, cover 0.
Hyperliquid L1: 0x2DBE has an approved API agent "orphic-deploy" 0x23354F1bcd8dD322778628696C3E9912588b6203 (valid 180 days) used to toggle big blocks; to be removed by Cashout. Big blocks are off.
Gas: our transactions paid 0.1 gwei; at 22:00 UTC the base fee was 56 gwei, so the Rotator's gas-aware HOLD is working as intended.

## 1. HyperEVM (chain 999): Morpho

| Contract | Address | How verified |
|---|---|---|
| Morpho Blue | `0x68e37dE8d93d3496ae143F2E900490f6280C57cD` | `MORPHO()` on Felix USDC, Felix USDT0, Gauntlet USDC and on both factories |
| MetaMorpho **v1.1** factory | `0xec051b19d654C48c357dC974376DeB6272f24e53` | `isMetaMorpho(FelixUSDC) = true`; Felix USDC exposes `lostAssets()` (v1.1 only); every v1 vault on the chain lists this factory |
| **Vault V2 factory** | `0xD7217E5687FF1071356C780b5fe4803D9D967da7` | `isVaultV2(FelixUSDCV2) = true`; runtime bytecode hash `0xba55eb73…5503` **identical** to Ethereum `0xA1D94F74…0405` and Base `0x45011255…5857` |
| MorphoMarketV1AdapterFactory (V2 adapter for Morpho Blue markets) | `0xaEff6Ef4B7bbfbAadB18b634A8F11392CBeB72Be` | `factory()` on Felix USDC V2's adapter |
| MorphoVaultV1AdapterFactory (V2 adapter for v1/v1.1 vaults) | `0xdf5202e29654e02011611A086f15477880580CAc` | `factory()` on two V2 adapters wrapping v1.1 vaults |
| Adaptive Curve IRM | `0xD4a426F010986dCad727e8dd6eed44cA4A9b7483` | `irmAddress` on every sizeable USDC/USDT0 market |
| Morpho Blue owner | `0x34EdAe4f1Fd1b5947f6bE560ca371a56042daCbA` | `owner()` |

**Conclusion that changes the plan: Vault V2 exists on HyperEVM, byte-identical to mainnet. Senior goes on Vault V2, not v1.1.** Felix itself has already migrated: Felix USDC V2 holds $8.41M (that is the "$7.9M" in the flow file); the v1.1 Felix USDC holds $3.21M.

Adapter types that exist on HyperEVM: Morpho Blue markets (MorphoMarketV1) and Morpho v1/v1.1 vaults (MorphoVaultV1). **There is no HyperLend adapter and no generic ERC-4626 adapter on this chain, and HyperLend's aTokens are not 4626 anyway. HyperLend allocation for senior = 0 on Monday**, exactly as the brief's fallback says.

**Second constraint: a USDC Vault V2 can only allocate to markets whose loan asset is USDC.** The adapters enforce `loanToken == vault.asset()`. The "25% USDT0 markets" sleeve is not reachable from a USDC vault without a swap, which Morpho vaults do not do. Decision needed (section 9).

### Reference vaults (live state read on-chain)

| Vault | Address | Asset | totalAssets | Fee | Notes |
|---|---|---|---|---|---|
| Felix USDC V2 | `0x51254785367d73A10a2Ea7d44B8e97b749BfbE8b` | USDC | $8.41M | perf 10%, mgmt 0 | one MorphoMarketV1 adapter `0xCB91635E00B15022869780753C55a61a29eaf6a0`, `maxRate` 63,419,583,967 per s (about 200% APR ceiling), virtualShares 1e12 |
| Felix USDT0 V2 | `0x6fF35ae1BAD0Edc0Cf354E0cd64f10e4D1726f57` | USDT0 | $4.78M | | |
| Felix USDC (v1.1) | `0x8A862fD6c12f9ad34C9c2ff45AB2b6712e8CEa27` | USDC | $3.21M | 10% to `0x4A8274…0B3A` | timelock 3 days, 10 markets in withdraw queue, APY 5.59% gross / 5.01% net (API) |
| Felix USDT0 (v1.1) | `0xFc5126377F0efc0041C0969Ef9BA903Ce67d151e` | USDT0 | $2.15M | 10% | APY 6.35% / 5.70% net |
| Gauntlet USDC (v1.1) | `0x08C00F8279dFF5B0CB5a04d349E7d79708Ceadf3` | USDC | $1.45M | 10% | APY 5.75% / 5.16% net |
| K3 USDC (V2, listed) | `0x589a57196c16d0CfAB3Ed229Fcfa959f65cA00bf` | USDC | $1.18M | | |

### USDC markets on Morpho Blue, HyperEVM (candidates for senior caps; API state 7 Nov)

All use the Adaptive Curve IRM above. Utilisation is 88 to 90% everywhere, so instant liquidity is thin: about $3M across all USDC markets.

| Market id | Collateral | LLTV | Supply | Liquidity | Util | Supply APY | Used by |
|---|---|---|---|---|---|---|---|
| `0x96c47d3797394dd25e33f814216793a89d2e6edcc54d1dac3ab4c2b2d82a73b9` | kHYPE | 77.0% | $9.27M | $1.14M | 88% | 5.55% | feUSDC |
| `0xd7d38220652d19c87099c3b23de9a70a1893620a050c635d1a94bd947c9c59a8` | WHYPE | 77.0% | $8.75M | $0.99M | 89% | 5.64% | feUSDC, K3 |
| `0xe7aa046832007a975d4619260d221229e99cc27da2e6ef162881202b4cd2349b` | kHYPE | 62.5% | $7.80M | $0.78M | 90% | 5.74% | gtUSDC, feUSDC |
| `0x45af9c72aa97978e143a646498c8922058b7c6f18b6f7b05d7316c8cf7ab942f` | UBTC | 77.0% | $0.66M | $0.07M | 90% | 5.79% | gtUSDC, feUSDC |
| `0xd13b1bad542045a8dc729fa0ffcc4f538b9771592c2666e1f09667dcf85804fc` | WHYPE | 62.5% | $0.52M | $0.05M | 90% | 6.13% | gtUSDC, feUSDC |
| `0xcac72237bf1391fd999e993cb8824dc38d4ef941856fc9c2680b96b8961b133b` | wstHYPE | 77.0% | $0.21M | $0.02M | 89% | 5.64% | feUSDC |

USDT0 markets for reference (not reachable from a USDC vault): kHYPE 62.5% $5.65M 6.46%, WHYPE 62.5% $4.84M 6.44%, UBTC 77% $1.29M 6.46%. **Exclude** the AVLT/USDT0 market `0x8eecdd03…0ba5` ($17M, 100% utilised, nonsense APY): it is a trap market.

## 2. HyperEVM: tokens and infrastructure

| Item | Address | Verified |
|---|---|---|
| USDC (HyperEVM, 6 decimals, symbol `USDC`) | `0xb88339CB7199b77E23DB6E890353E22632Ba630f` | `asset()` on Felix USDC and Gauntlet USDC, `decimals()`, `symbol()` |
| USDT0 | `0xB8CE59FC3717ada4C02eaDF9682A9e934F625ebb` | `asset()` on Felix USDT0 |
| WHYPE | `0x5555555555555555555555555555555555555555` | code present; asset of Felix HYPE vaults (API) |
| kHYPE | collateral of the two largest USDC markets | address not read; take from market params when needed |
| CoreWriter precompile | `0x3333333333333333333333333333333333333333` | code present (1,091 bytes) |
| Read precompiles | `0x0000000000000000000000000000000000000800` and up | code present |
| Safe singleton 1.4.1 | `0x41675C099F32341bf84BFc5382aF534df5C7461a` | bytecode **matches Ethereum** |
| SafeL2 1.4.1 | `0x29fcB43b46531BcA003ddC8FCB67FFE91900C762` | code present |
| SafeProxyFactory 1.4.1 | `0x4e1DCf7AD4e460CfD30791CCC4F9c8a4f820ec67` | bytecode **matches Ethereum** |
| Zodiac Roles v2 mastercopy | `0x9646fDAD06d3e24444381f44362a3B0eB343D337` | bytecode **matches Ethereum** |
| Zodiac ModuleProxyFactory | `0x000000000000aDdB49795b0f9bA5BC298cDda236` | bytecode **matches Ethereum** |
| CreateX | `0xba5Ed099633D3B313e4D5F7bdc1305d3c28ba5Ed` | code present |
| Permit2 | `0x000000000022D473030F116dDEE9F6B43aC78BA3` | code present |
| Multicall3 | `0xcA11bde05977b3631167028862bE2a173976CA11` | code present |

Safe 1.4.1 and Zodiac Roles v2 are both on HyperEVM at canonical addresses with mainnet bytecode. The audited path for the agent key is available. My recommendation (in-contract allowlist for Monday, Zodiac in week two) stands on schedule grounds only; the dependency objection is gone.

## 3. HyperLend

- Rates API live: `https://api.hyperlend.finance/data/markets/rates?chain=hyperEvm`. Returns a map keyed by underlying token address with `supplyAPR, supplyAPY, borrowAPR, borrowAPY` **already in percent**. USDC supply APY 6.91%, USDT0 6.49% at time of reading (both higher than the 5.8% in the brief).
- No Morpho V2 adapter exists for it, so it is a Rotator data source and a junior-sleeve candidate, not a senior venue, on Monday.

## 4. Elysium (Kinetiq's Hyperliquid L2)

Mainnet read back 9 Nov 2026 04:42 UTC: RPC https://rpc.elysium.kinetiq.xyz, eth_chainId 0x1863d = 99901, block 2,929,938, base fee 0.1 gwei. Bridged USDC on Elysium confirmed 9 Nov 14:30 UTC by two onchain reads: `0xb47c4C8F73F009CC0C0d3f92B388d13E293F0B65` (symbol USDC, 6 decimals, `l1Address()` = HyperEVM USDC 0xb883...630f; HyperEVM gateway router 0x5D24...68c0 `calculateL2TokenAddress(HyperEVM USDC)` returns the same address; total supply about 2.72M USDC). No Orphic entry contract on Elysium yet: canonical bridge is HyperEVM to Elysium about 1 minute, Elysium to HyperEVM about 5.5 days (483,840 blocks), so UI routes every action to HyperEVM until Kinetiq answers the fast-exit question (asked via Tuna, 9 Nov).

| Item | Status |
|---|---|
| Mainnet launch | 9 November 2026, confirmed by Kinetiq's blog. No time of day published. |
| Mainnet chain id | **99901 unverified.** Kinetiq's docs say chain id and explorer are "published at launch". 99901 appears in third-party chain-registry PRs (dRPC, ShapeShift). |
| Mainnet RPC | Not public yet. Conduit already serves `https://rpc-elysium-mainnet.t.conduit.xyz` but it answers "unauthorized rpc key" (so the infrastructure exists). Docs list Alchemy `https://elysium-mainnet.g.alchemy.com/v2/{API_KEY}`. **You will need an Alchemy or Conduit key on Monday morning; that is a login only you have.** |
| Testnet | chain id `99801`, public RPC `https://testnet-rpc.elysium.kinetiq.xyz` (answers), explorer `https://elysium.kinetiq.xyz/testnet-explorer`, settles to HyperEVM testnet 998 |
| Stack | Arbitrum Orbit (Nitro/ArbOS) run with Conduit, AnyTrust DA, native HYPE gas (`msg.value`, 1:1 bridged), 100 ms blocks, single sequencer at launch |
| Canonical token bridge | Standard Orbit gateways. Deposit HyperEVM to Elysium "within a minute". Withdrawal is optimistic; **challenge period length is not published anywhere I could find.** L2 token address: `L2GatewayRouter.calculateL2TokenAddress(hyperEvmToken)`, deterministic before first deposit. |
| USDC on Elysium | Bridged representation of HyperEVM USDC `0xb88339…630f` through the canonical gateway. Mainnet address derivable only once the mainnet router address is published. Docs warn about look-alike tokens. |
| Testnet addresses (shape only, mainnet "coming soon") | Elysium router `0x89659883a9d980925733B0A698F117AAb65ac718`, Elysium ERC-20 gateway `0x30545d8b24185DdFe83E75aB6939f867b664e2E1`, testnet USDC `0x7D29d8047B905000459c0E80c34a26CeedcB47b2`, testnet WHYPE `0xCD57F65c2B0e5881CFC2E609F7CD53b746E1F234`, HyperEVM-testnet router `0x1aAE2caD8B0249905492087EF230FcCEa3707C45`, inbox `0x11178Df40CBf87a4343f4B3F8B09B366ceFA8Ec0`, rollup `0xEbf08e34941fd93a0Fc1cD89dbBF7447267039Df`. Multicall3 at the canonical address. |
| CoreWriter / HyperCore reads on Elysium | Not at launch. "ElysiumCoreWriter" predeploy and market-data precompile arrive in an ArbOS upgrade about four weeks after mainnet. |
| Builders allocation | 25% of sequencer revenue to applications that drive blockspace usage (Kinetiq blog). Mechanism unpublished. |
| Wormhole / Mayan | Announced partnership (Crypto Briefing, early Nov). Live status at launch **unverified**; the page would not load from here. |
| Uniswap v4 PoolManager on Elysium | **Unverified.** Uniswap announced an Elysium deployment (26 Oct). o1.exchange's launcher is not findable from here. Monday-morning checklist item, with o1 tax mode as the fallback exactly as the brief says. |
| Nest, Aero, Elyra | Not verifiable before mainnet RPC is public. Monday-morning checklist. |

## 5. Circuit

Not re-verified today (no on-chain surface to read). Treated as the brief states: strategy authoring and backtesting only, never custody.

## 6. What this changes versus the brief and the design note

1. **Senior is a Morpho Vault V2**, created from factory `0xD7217E…7da7`, with a MorphoMarketV1 adapter from `0xaEff6E…72Be`. V2 gives us: a **management fee paid to a recipient** (the 0.5-point give-up to junior, set `managementFee` with `managementFeeRecipient = JuniorVault`, no custom code), a performance fee switch we leave at 0, absolute and relative caps per market, a liquidity adapter for instant withdrawals, `forceDeallocate` for depositors, and gates we leave open. The flow file's structure is correct; the note's "Morpho V2" was right and the brief's hedge is resolved.
2. **Timelock sequencing is easier than the brief assumed.** In Vault V2 every curator function starts with timelock 0 at creation. We can set adapters, caps and fees in the deploy transaction batch, then raise the timelock as the last step. So caps do not have to go in today; they go in Sunday's deploy batch, and nothing can be sent today anyway because only you sign.
3. **HyperLend 25% becomes 0** (no adapter). **USDT0 25% cannot be done from a USDC vault.** Both fold into USDC markets or idle; see decision below.
4. **Felix's own fee is 10% of yield on top of the markets' rates**, so holding feUSDC naked nets about 5.0%, not 5.2%. Our own vault on the same markets with 0 performance fee and 0.5% management fee gives senior about 5.1 to 5.2% net at today's rates. That is the honest comparison for the "how it works" page; still no APY promises in public copy.
5. Elysium specifics (chain id, RPC, canonical USDC, PoolManager, Wormhole) are **Monday-morning items by construction**; the runbook will have a slot for each with the exact read-back command.

## 7. Senior allocation as the facts allow (proposal, estimates)

| Sleeve | Brief | Now possible | Proposed cap |
|---|---|---|---|
| Blue-chip USDC markets | 40% | kHYPE 77%, WHYPE 77%, kHYPE 62.5% | 30% / 30% / 20% absolute caps, relative cap 50% each |
| USDT0 markets | 25% | not from a USDC vault | 0 |
| HyperLend | 25% (if adapter) | no adapter | 0 |
| UBTC 77% USDC market | | thin ($0.66M) | 10%, relative 20% |
| Idle / liquidity | 10% | vault idle balance | 10% minimum, enforced by Rotator, plus V2 `forceDeallocate` for depositors |

Blended gross at today's rates about 5.6% on the deployed 90%, about 5.1% on the whole, minus 0.5% management fee to junior. Estimates, not promises.

## 8. Tooling state in my sandbox

Foundry 1.5.1 (forge, cast, anvil, chisel) installed; HyperEVM RPC, Ethereum and Base public RPCs, Morpho API, HyperLend API all reachable. Elysium testnet RPC reachable; mainnet RPC does not exist publicly yet. GitHub reachable for cloning; the Orphic org push waits for your authorisation.

## 9. Decision needed from you (one)

Senior's USDC sleeve mix given constraints 3 and 4. My recommendation: Vault V2, caps as in section 7 (kHYPE 77% 30%, WHYPE 77% 30%, kHYPE 62.5% 20%, UBTC 77% 10%, 10% idle), 0.5% management fee to junior, 0 performance fee, 3-day timelock after setup. The alternative is to add the MorphoVaultV1 adapter and park a slice in Felix USDC v1.1 for diversification across curators, at the cost of paying Felix's 10% fee on that slice.

## Settle rehearsal, 9 Nov 2026 (forge fork of mainnet at block 50832164)
Warped to 15 Nov 21:32 UTC (lastSettle + 7d + 5m). accrueInterest minted 0.0302 osUSDC of fee shares to junior (worth 0.030 USDC);
recall from Felix brought 76.06 USDC back to idle (81.06 idle); settle set pricePerShare 1.0011729 (from 1.0000) and lastSettle to the
warp time; settle again reverted TooSoon. The dust exit (1e6 share-wei, requested 8 Nov, notice ends 16 Nov 00:00 UTC) stayed pending at
that settle and was priced at the following one (15 + 7 days), owed 0 USDC by rounding; claimExit cleared it. Test: contracts/test/fork/SettleRehearsal.t.sol
(run with --fork-url; excluded from the default suite). Keeper change the same day: the junior settle check runs every hourly tick
(the contract allows settle from lastSettle + 7d - 1h), so the first live settle lands at the 22:07 UTC tick on Sunday 15 Nov, not a week late.

## Circuit, 9 Nov 2026
Account "orphic" on Circuit (passkey held by Cashout); CLI permit in the sandbox (7 days account, 24h signing). Circuit wallet
0x7ffc5e962696ad5b0412f3908fdc442f70b71252 funded 0.02 HYPE on Elysium and 0.3 HYPE on HyperEVM (from the junior owner wallet).
Agents uploaded: orphic-rotator 3c05032e-3df5-4454-aa3d-b25550f23f0d (hosted session 9461 on the Circuit wallet, dryRun=true, shadow week
from 20:09 UTC) and orphic-neutral 8bcba87d-fc43-49ef-9803-af3ac0d093f6 (paper session ses_1f421509-f911-48a0-9c0d-d4cfcd47fa36, 1,000
simulated USDC, started 20:53 UTC through the Orphic partner app). Partner app "orphic" linked to the account with a 30-day permit
(expires 9 Dec 20:53 UTC) held in the sandbox; the X25519 key for that permit is test-only and not the production key for orphic.fi.
Funding read at 20:48 UTC: HYPE 8h -8.93% annualised, 24h -1.93% (Circuit data equals Hyperliquid's fundingHistory to the digit), so the
neutral agent stayed flat. 90-day funding (Hyperliquid, annualised): HYPE 11.2%, BTC 9.2%, ETH 8.8%, SOL 7.4%; 7 to 13% of hours negative.
Elysium 9 Nov: no Uniswap v4 PoolManager or v3 factory deployed at canonical addresses; Nest not live, asked for testnet addresses.

## Montra launches and the Sniper, 10 Nov 2026 (read live)
- Elysium's meme launchpad is Montra (montramarkets.xyz): every launch is a Uniswap v4 pool of native HYPE against the token, no bonding curve, graduation at about 17x the open (roughly $51k cap from a $3k start). 88 graduated tokens in the first six days; 20 to 40 new pools an hour on 10 Nov.
- Keyless feed: `GET https://api.montramarkets.xyz/api/tokens?stage=new|graduating|graduated` (24 per page) with `marketCapUsd`, `holders`, `volume24hUsd`, `volume1hUsd`, `launchedAt`, `totalFeePips`, `price` (HYPE per token), `quote.usd` (HYPE in USD); `/api/tokens/<address>` for one token. CORS open.
- Trading: LaunchRouter `0xc6e9a8e1a99023b67067b8a3605403b8d7b3a157`, `swapExactIn(((currency0, currency1, fee, tickSpacing, hooks), zeroForOne, amountIn, minAmountOut, recipient, deadline))`, selector `0x9bfaf204`, pool key `(0x0, token, 0x800000, 200, 0x6b1216a40b65c83e9c9e18a562c446697b8cf8ec)`. Buy = zeroForOne true with HYPE as value; sell = false after approving the router. Verified: the same key sells graduated tokens hours and days later (eOHM, INDEX10, HYPEPE).
- Fees: each token sets `totalFeePips` (1% to 5%) per side; the first 30 minutes after launch carry an anti-snipe fee of up to 99%. Round trips measured: 96% to 98% kept on 1% to 2% tokens, 90% on a 5% token.
- Every Montra token is a 45-byte EIP-1167 clone of one implementation, so there is no per-token honeypot code; the fee and the anti-snipe window are the only traps, both in the hook.
- Copycats outside Montra are real traps: a "$Montra/WHYPE" Uniswap v2 pool (factory 0xbbbcc628…) with $60k of first-hour volume lets fresh wallets buy and never sell (buy delivers 2.6x the quoted tokens as bait; sells revert with TRANSFER_FROM_FAILED from any new wallet). "$BOXA" on the same factory, same trap. Clean v2/v3 tokens on Elysium exist (FULL, VAERU), but the Sniper trades Montra only.
- The honeypot probe (`contracts/src/tools/HoneypotProbe.sol`) is never deployed: its runtime bytecode is placed at `0x…c0de` by an `eth_call` state override (Elysium RPC honours overrides), buys with the real slot size and sells back at 100%, 50%, 25% and 10%. Verdicts above came from it.
- Elysium RPC: ~0.1 s blocks, `eth_getLogs` over the whole chain with a topic filter answers in about a second, historical `eth_getBalance` works, CORS `*`.
- Circuit on Elysium: swap providers are relay, kyberswap and weth; none route hour-old Montra tokens (Kyber: "token not found"). `agent.data.pools` does index Elysium pools (v2, v3, v4 with hooks) with age, volume, trades and liquidity.
- Circuit limitation found the hard way: a session started through the partner API (how Orphic starts agents) cannot send `agent.wallet.transactions.create`: "A partner app can't move money out of your own accounts or sign messages; do that on Circuit". Exchange orders and routed swaps work; raw transactions do not. The Sniper's first buy (CACHE at $25k) failed on it; session 9602 stopped. Sessions started on Circuit's own page can send transactions (the Rotator shadow is one).
- Sniper agent: id `68d25adc-ca1d-4e34-8d82-a17510e50360`, `agents/orphic-sniper`, continuous (every minute), Elysium native HYPE, minimum 0.1. Settings: minMcapUsd 25,000, takeProfitPct 30, stopLossPct 70; fixed in code: 50 holders, $5,000 24h volume, 30 minute age, 5 slots of 20%, 10% max slippage, 0.02 HYPE gas reserve, one buy per token ever. Verified on live state with a harness: gates, probe, buy calldata (router accepts it), sell calldata and the mark from a real holder (2.763 HYPE for 9.25M CACHE), take profit and stop branches.
- Orphic Circuit wallet 0x7ffc… holds 0.27 HYPE on Elysium (0.25 bridged from HyperEVM on 10 Nov via Inbox depositEth, tx 0x889109…; Circuit reported it dropped, the chain says success) and 0.05 on HyperEVM.

## First live settle and Sniper results, 15 Nov 2026 (read onchain)
- Junior settle #1 ran unattended on the 21:41 UTC tick: recall 76.06 USDC from Felix (0xfe29fd…), settle 0x138457…, lastSettle 1794778909 (21:41:49 UTC); next tick redeployed idle to Felix. Junior 81.089 USDC on 81 shares (pps 1.0011). Senior 316.26 USDC, 100% Felix at 3.44%, rotator holding (weekly gain $0.02 vs cost floor $0.23). Every hourly run green since 10 Nov.
- Circuit sessions on the Orphic account: rotator shadow 9461 running; neutral paper 9487 -0.39% after 6 days (HYPE funding mostly near zero or negative that week); sniper 9606 running since 10 Nov 19:18 UTC on 0.1 HYPE.
- Sniper: buys and sells DO execute from a session started on Circuit's own page (partner-started sessions still cannot). 15 snipes 10 to 11 Nov, then out of HYPE (0.0019 left, slot 0.016) and idle since. 6 wins (+30% to +57%) and 9 losses (-70% to -92%), net -0.075 HYPE on 0.24 HYPE cycled (-31%, about $5). Stops fire at -70% to -75%; the -87%/-92% ones were sub-minute dumps. Every one of the 15 tokens sits near $3k cap on 15 Nov, graduated or not: Montra launches round-trip to zero within a day. The three largest wins were sold within 3 minutes of entry.
- Arithmetic: +30% take / -70% stop needs a 70% hit rate to break even before fees; observed 40%. Candidate rule set for a second run: -30% stop, +30% take, 60 minute time stop.

## Junior v1.1 deployed, 17 Nov 2026 (plan6, signed by 0x2DBE from Chrome, big blocks on then off)
- JuniorVault v1.1 `0x9c265F8FA3CC4ec68a2491C7135A649F2B58269B` (block 51523024, tx 0x355d76…2519), SeniorShareGate `0xe502BA6d40b3296A6bf709592AE1B74Ba6F5a931` (block 51523085). Seeded, deposits paused, cap $5,000, wallet cap $5,000, agent 0xC772…6956, 4 markets + Felix + senior as venues, rules: Felix deposit/redeem/withdraw, senior redeem/withdraw, USDC approval to Felix only. No Morpho market rules. Owner 0x2DBE.
- Old junior 0x20D5…7F2E: Morpho supply and withdraw rules switched off (block 51523390). Still senior's fee recipient and still holds Cashout's 80 shares until plan 8 lands and the exit is claimed.
- Pending: plan7 (senior admin 0x9EDf, submit setManagementFeeRecipient(v1.1) and setReceiveSharesGate(gate)), plan8 three days later (apply both), then requestExit on the old junior, claim after the next settle, deposit into v1.1, switch keeper `junior` and web `addresses.junior`, unpause.
- Plan7 submitted 17 Nov by 0x9EDf: setManagementFeeRecipient(v1.1) executable at 1795195073 and setReceiveSharesGate(gate) at 1795195091, both 20 Nov 2026 17:18 UTC. Plan8 applies them.

## Sniper v2, 17 Nov 2026
Three presets, same code with a different PRESET block, all on Circuit: Proven 68d25adc-ca1d-4e34-8d82-a17510e50360 (re-uploaded: 60 min time stop, -30% default stop, fee cap 5% a side), Early 5adcc683-6c0f-4aa7-9dd3-6fdf6dafd1f5 ($10k, 30 holders, $2k, 8 slots, +50/-35, 45 min), Runner 46474367-7fb7-43d4-aebf-c772083b8880 ($35k, 80 holders, $10k, 60 min old, 3 slots, trail 25% from peak once +30%, -30%, 4 h). Exits run on the live sell quote; harness in the scratchpad showed hold, stop, time stop and take profit branches firing. orphic.fi/agents/orphic-sniper shows the presets, the three per-session knobs (cap, take profit, stop), the fixed rules, launchpads (Montra only verified) and "Orphic fee: none yet, 0.5% planned". CLI sign-in on Circuit is a 7-day passkey handoff; it expired 16 Nov and was renewed 17 Nov (`circuit auth login` prints the link, Cashout taps).

## Vaults page and Builder, 19 Nov 2026
orphic.fi/vaults is now one table (core, strategies inside junior, venue allowlist, bets) with a side panel per row; the deposit flow is the old VaultArea inside the panel. Live rates: Felix 7-day avg and the four Morpho markets from the Morpho API; HyperLend USDC (pool 9d21c8a0…) and HLP (c676790b…) from DefiLlama yields; all labelled estimates. Nav: Vaults, Portfolio, Builder, Docs; /agents routes still work. orphic.fi/builder is phase one of vaults-as-a-service: six steps, draft in localStorage, produces a config JSON (web/src/lib/builder.ts) the team copies and sends; Orphic deploys from it with the signer plans and hands ownership to their Safe. Phase two: factory contract, then the SDK.

## Venue rates, 20 Nov 2026: read from the venues, not an indexer
web/src/lib/onchainRates.ts. Morpho markets: Morpho Blue market() + idToMarketParams() + Adaptive Curve IRM borrowRateView(), supply APY = exp(borrowRate·util·(1−fee))−1. Felix: withdrawQueue + position() per market, assets-weighted market APR net of Felix fee(), compounded; spot only (public RPC returns latest for historical block tags, so no onchain 7-day). HyperLend: Pool 0x00a89d7a5a02160f20150ebea7a2b5e4879a1a8b getReserveData(USDC).currentLiquidityRate (ray) compounded per second; aUSDC 0x744E4f26ee30213989216E1632D9BE3547C4885b totalSupply as TVL. HLP: Hyperliquid info API vaultDetails for 0xdfc24b077bc1425ad1dea75bcb6f8158e10df303 (CORS *): realised = (month pnl delta / mean account value) · 365/days; Hyperliquid's own apr shown beside it. Checked by hand the same minute: Morpho kHYPE 62.5% 4.77%, HyperLend 3.92%, HLP apr 18.03% vs realised 16.85%. DefiLlama and the Morpho API 7-day are no longer used for rates; useVault's senior estimate uses the computed Felix spot.

## Vaults page: Private Credit row (20 Nov)
- Third Core row "Orphic Private Credit": 90-day terms, KYC required, coming soon. Rate column reads "fixed", set per term, no number shown by design. Side panel: status Deposits not open, first window to be announced. No contract exists yet.

- Plan8 (execute fee recipient + gate on senior; anyone may send, timelock passed 20 Nov 17:18 UTC) and plan8b (requestExit of all 79.999999999999 old-junior shares from 0x2DBE; notice to 28 Nov 00:00 UTC, priced at the settle of Sun 29 Nov, claim then) written 21 Nov, both simulated ok. After the claim: deposit into v1.1, setDepositsPaused(false), switch keeper and web to v1.1.
- 21 Nov 03:4x UTC: plan8 executed from 0x9EDf (blocks 51825467, 51825477): senior managementFeeRecipient = junior v1.1, receiveSharesGate = gate; read back onchain. Plan8b executed from 0x2DBE (block 51825579): requestExit of all old-junior shares, readyAt 28 Nov 00:00 UTC, claim after the 29 Nov settle. Next: plan8c (claimExit, deposit into v1.1, setDepositsPaused(false)), then keeper and web to v1.1.
- 21 Nov: Rotator spread rule added (keeper/src/engine/allocate.ts decide): when more than maxConcentration (90%) of the book sits in one venue and the plan reduces it, move once if the one-off cost is under spreadCostCapUsd ($2), regardless of the 3x margin. Fires at the first hour with gas under about 10 gwei; the margin rule governs after. Dry run 04:05 UTC: 9 steps, Felix 100% to 15% Felix / 83% four Morpho markets / 2% idle, cost $0.77 to $1.99 as gas moved 3.7 to 9.4 gwei. Live keeper is the GitHub hourly run (0xC772, allocator); Circuit copy is the dry-run shadow, bundle rebuilt.
- 21 Nov: senior idle target 0 (was 2%), Felix 17%. Felix is the V2 liquidity adapter, so withdrawals pull from it in the same transaction; idle earned nothing for no benefit.
- 21 Nov 04:2x UTC: sniper v2 sessions 10239/10240/10241 stopped (no positions). Circuit wallet 0x7ffc sent 0.6893 HYPE on Elysium and 0.0498 HYPE on HyperEVM to 0x2DBE (Circuit cannot bridge Elysium to HyperEVM; the Elysium leg must be bridged by the owner). 0.01 HYPE left on Elysium for the Rotator shadow.
- 21 Nov: junior v1.2 drafted: HyperLend (Aave v3 pool 0x00a8…1a8b, aUSDC 0x744E…885b) as a "lender" venue kind, aToken balance as valuation, agent limited to supply/withdraw with junior as receiver. 9 fork tests pass on the real pool; existing suites pass. Review note ops/REVIEW-junior-v1.2.md for Finn. Not deployed. Test suites now default to https://hyperliquid.drpc.org (archive); the public RPC returns current storage for old blocks.
- 21 Nov: plan9 (junior v1.2 deploy from 0x2DBE: create JuniorVault + SeniorShareGate, seed, venues incl. HyperLend lender, rules, router recipients to v1.2) generated with script/07_DeployJuniorV12.s.sol and replayed on an anvil fork: 7 steps all ok, state read back (lenders 1, rules supply/withdraw offset 64, approval USDC->pool, gate.junior and router.junior = v1.2). Needs big blocks (6.2M gas create) and 1 USDC in 0x2DBE for the seed. After plan9: plan9b from 0x9EDf submits setManagementFeeRecipient(v1.2) and setReceiveSharesGate(gate v1.2), 3-day timelock; v1.1 retired unused.
- 21 Nov 16:4x UTC: junior v1.2 deployed by 0x2DBE via plan9 and plan9c: JuniorVault 0xF293D890De6755aB40B8cbD60872aa00351796CE (seeded, paused, agent 0xC772, caps 5k, 4 markets, Felix+senior vaults, HyperLend lender with supply/withdraw rules offset 64, USDC approval), SeniorShareGate 0xc46B93F7092ec396150E1ff9A463607e03264Bff, FeeRouter junior -> v1.2. Blocks 51871762..51872677 (+ one duplicate step-5 revert, harmless). v1.1 0x9c26 retired unused. Next: plan9b from 0x9EDf (submit recipient + gate, executable 24 Nov ~16:45 UTC), then execute (plan9d), 29 Nov old-junior claim -> deposit v1.2 -> unpause; keeper + web to v1.2; big blocks off for 0x2DBE.
- 21 Nov 16:49 UTC: plan9b submitted from 0x9EDf (blocks 51872957, 51873004): senior setManagementFeeRecipient(v1.2) and setReceiveSharesGate(gate v1.2) executable 24 Nov 16:49 UTC; plan9d prepared to execute them. Big blocks turned off for 0x2DBE.
- 21 Nov: keeper junior rotation (engine/juniorAllocate.ts + exec/juniorRotate.ts): Felix vs HyperLend by venue rate net of gas, reserve idle, HyperLend capped 20%, settle-day recall from both; HyperLend venue bound to junior v1.2 address so older juniors never see it; 10 unit tests; dry runs clean on old junior (hold, reserve = exit owed) and v1.2 (hold, seed under reserve floor). Senior spread rule fired 21 Nov 04:05 UTC: 17% Felix / 49% kHYPE 62.5 / 10% kHYPE 77 / 20% WHYPE / 3.5% UBTC, $1.99 gas. Web: senior "where it sits" and est. APY now read from the venues (useSeniorBreakup), blended net of fee; junior copy corrected to Felix today, HyperLend from v1.2. Ranger: Circuit now supports all v4 hook types; first paper run on Nest succeeded 16:51 UTC; hourly paper runs scheduled (task trig_01RNFREuYzPg4aXo2vzSFpoE) logging to ops/ranger-paper.log.
- 21 Nov: proving-period economics: marginFactor 1 (was 3), dailyCostCapUsd 1 across senior and junior moves; spend ledger keeper/ops/spend.jsonl (cached between GitHub runs); reserve pull-backs exempt from the cap. Put 3x back when the book is real.
- 21 Nov 17:18 UTC: HLP plumbing test live from the agent wallet 0xC772 (keeper/src/hlpTest.ts, workflow hlp-test.yml, log keeper/ops/hlp-test.log): bridged 10 USDC via Circle CoreDepositWallet 0x6b9e773128f453f5c2c60935ee2de2cbc5390a24 (lands on Core spot for a new account), usdClassTransfer refused (unified account), vaultTransfer 9 USDC into HLP ok: equity 8.999999, locked until 25 Nov 17:18 UTC. Lessons for junior v1.3: deposit wallet to spot, no class transfer needed, vaultTransfer from unified balance, 4-day lock from last deposit.
- Ranger paper session (local, wallet 0xd66b…1228, Circuit session 1): created 19 Nov 14:34 UTC with --amount 50 (50 paper USDC + 0.146 HYPE paper gas seed). 19 Nov run bought $25 of HYPE (0.3642 at 68.45) then the open failed (hooks). 21 Nov 16:51 UTC topped up $2.38 and opened the 10% range with 0.3732 HYPE + 22.62 USDC ($45.24); $1.82 gas reserve, $2.86 HYPE drawdown between runs, rest fees. Circuit accounting reconciles; only gap is valueUsd null on v4 supplied holdings ("worth $?"). Source of truth: embedded Postgres at ~circuit/orphic-ranger/.circuit/engine (start with pg_ctl on a private socket; tables agent.logs, money.operations, money.session_allocations, money.simulated_accounts).
- 23 Nov 00:2x UTC, DEX venue read straight from HyperEVM (drpc for state, public RPC for logs, Swap events over the last 86,400 blocks, input leg valued at the pool's own price; HYPE $62.72, UBTC $61,112, UETH $1,718 from the Project X pools). Project X (Uniswap v3 fork, LPs keep fees, slot0 feeProtocol 7/7 i.e. 1/7 to the protocol if the fork keeps Uniswap's semantics, unverified): WHYPE/USDC 0.05% 0x6c9a33e3…9285 TVL $12.81M, 15,566 swaps, $27.83M volume, $13.9k gross fees (39.6%/yr pool-wide on TVL); WHYPE/USDC 0.3% 0x422e586c…2f54 $5.10M TVL, $2.05M vol, $6.1k fees (43.9%); WHYPE/UBTC 0.3% 0x0d6ecb91…2525 $5.62M, $1.69M, $5.1k (33.0%); WHYPE/USD₮0 0.05% 0xbd19e19e…b57d $465k, $1.02M, $511 (40.2%); WHYPE/UETH 0.3% 0xaf80230e…5437 $938k, $227k, $681 (26.5%); USDC/USD₮0 0.01% 0x94291bea…ebec $114k, $85k, $8 (2.7%). Ramses CL USDC/USD₮0 0x46abbdfc…e63e: fee 0.0021%, 50% of fees to the protocol/voters, onchain TVL $147k (subgraph says $250k), 3,496 swaps, $2.82M vol, $59 gross fees (14.7% gross, ~7% to LPs). Project X subgraph (Goldsky uniswap-v3-hyperevm-position) agrees within 2% on volume and fees. DefiLlama's pool-level Project X table was wrong (showed UETH/kHYPE $280k vol; no such pool in the top 20). Conclusion: no stable pool beats lending for senior; Project X WHYPE/USDC 0.05% is the Ranger candidate (100x Nest's volume), junior/strategy only because of IL.

- 23 Nov 14:4x UTC, can Circuit drive Project X? No. `circuit capabilities` shows HyperEVM (ethereum:999) with liquidity protocols uniswap-v3, uniswap-v4 and metric. The uniswap-v3 action takes a pool as sorted tokens plus fee tier on "the network's canonical factory"; the registered position manager 0x39654a85a4c05127f5fd6ed22caec077a0fb1377 (name "Uniswap V3 Positions NFT-V1") reports factory 0xf0db7b58379503491d857dB50AC9ece64c653918, and that factory has no WHYPE/USDC pool at any fee tier (getPool returns zero for 100/500/3000/10000). Project X pools 0x6c9a…9285 and 0x422e…2f54 report factory 0xFf7B3e8C00e57ea31477c32A5B52a58Eea47b072, a different deployment, and `circuit data pools --pool` returns no row for them. Only route would be action/evmTx with hand-built calldata to Project X's position manager, which is new unaudited LP logic, so not taken. Circuit's own pool catalog on 999 has one active WHYPE/USDC pool, Metric 0x76abc66e0812736b22e1a96c1d3497ed307c3e7f (factory 0x2a53833cc95548cf52c7b159110e22d3a9018f32): 24h to 14:39 UTC 4,804 trades, $1.86M volume, $47.6k liquidity (575 WHYPE + 8,238 USDC); fee tier not reported, not yet verified onchain. Paper Ranger stays on Nest (Elysium).
- 23 Nov 19:3x UTC, Metric via Circuit: a Metric paper Ranger (project orphic-ranger-metric, agent 19b81245-f6d2-4c02-8351-973656f8de13, same code as the Nest Ranger with protocol "metric") fails at the supply step on both chains: the engine log shows Circuit calling Metric's API and getting `HTTP 404 {"error":"Unknown chainId: 99901"}` for Elysium pool 0xef3ac7034eac6bf3b37d3a78b6a510c7c8ac53c0 and `Unknown chainId: 999` for HyperEVM pool 0x76abc66e0812736b22e1a96c1d3497ed307c3e7f. Swap legs simulate fine. So Circuit cannot drive Metric on either Hyperliquid chain until Metric's API lists them; reported to foobar. Elysium yield survey the same day (DefiLlama API): $7.8M TVL across 23 protocols, all DEXs; no lending, no stablecoin yield, no yield pools; busiest USDC pools by 24h volume Metric USDC/WHYPE $2.27M on $221k liquidity, Uniswap v4 USDC/HYPE $788k on $151k. Nest paper mark (keeper/scripts/rangerMark.mjs, ops/ranger-mark.log) back-filled from 21 Nov 16:51: fees $0.0945 on $45.16 in 2.05 days, 0.21% (37%/yr simple), total +2.3% mostly HYPE price, hold would be +4.0%.
- 26 Nov 00:27-00:44 UTC: HLP round trip finished from the agent wallet 0xC772 (log keeper/ops/hlp-test.log). Withdraw: a partial withdraw must leave at least $5 in the vault ("Vault deposits must be at least $5"); withdrawing everything needs the exact equity, which ticks between read and send, so the keeper must withdraw all through a fresh read or leave $5. 4 USDC out landed on the unified balance at once, no commission. Back to HyperEVM: spotSend is refused on a unified account ("Action disabled when unified account is active"); sendAsset spot to spot to 0x2000000000000000000000000000000000000000 works and lands in seconds. Fee: the first Core to EVM send cost 1.001237 USDC (one-time 1 USDC plus gas), later sends 0.0012; an amount that leaves less than the fee fails ("Insufficient USDC or HYPE balance for token transfer gas"). For the adapter: use CoreWriter sendAsset (action 13, spot to spot), not spotSend (action 6) as Across's spot-to-spot path does, if a contract's Core account is unified; budget one 1 USDC charge in total, for the adapter contract's own Core account (depositors never get Core accounts). Left: 5.005588 USDC in HLP (the $5 floor), 0.006288 on Core, 4.219863 on HyperEVM.
- 28 Nov 18:51 UTC: junior v1.2 settle #1 ran unattended on the scheduled rotator run 46178057207 (GitHub skipped every run 13:30 to 18:50; settle was allowed from 15:27): tx 0xf6abf1…75d3, lastSettle 1795891885, pricePerShare 1.001067, 11.0117 USDC on 11 shares (read onchain). Run went red only on the index push (rejected by a concurrent push); push step now rebases and retries (4602f98).
- 1 Dec 18:2x UTC: junior HLP leg live. plan11 deployed HlpAdapter v1 0x473e2B09202cC9f917BD307a5bC38BC1dE300AE1 (block 52757060) and activated it; checking it showed the activation dollar set its share price (20 USDC buys 19 shares, the virtual share keeps ~5% of the leg), so it was never funded. plan11b (keeper/scripts/makePlan11b.mjs) deployed HlpAdapter v2 0xae21c1811b8B419C5F5729b2a2ee432FF935bF46 (block 52760232; totalAssets 0 with no shares, 6 extra share decimals, first deposit >= 1 USDC), swapped it into junior in one multicall (block 52760593: removeVault(v1), v1 approval off, addVault(v2), approval + nine rules) and activated it (Core account exists, spot 1 USDC, mode "default" = separate spot and perp, totalAssets 0, previewDeposit(20 USDC) = 20e12 shares). v1 keeps 1 USDC on Core, unowned and unused. Keeper juniorVenues.hlp on (35% cap, $50 minimum, 3-point edge); first dry run: hold, target 2.45 USDC under the 50 minimum. Fork suites: 8 + 9 pass.
