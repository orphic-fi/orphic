# Paper book, junior strategies

Marked 2026-12-01T03:21:51Z, 9.44 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.00 | $1.4524 (3.216%, 124.4%/yr) | 4.076% | 157.6% | $48.30 (6.944%) | in range -235650..-233640, 4 ranges, HYPE 68.81 |
| Nest ±20%, own rule | $47.94 | $0.7769 (1.727%, 66.8%/yr) | 6.543% | 253.0% | $48.13 (6.949%) | in range -237550..-233480, 1 range, HYPE 68.81 |
| Project X 0.05% ±10%, own rule | $47.37 | $1.8629 (4.140%, 160.1%/yr) | 5.262% | 203.5% | $48.04 (6.748%) | in range -235680..-233660, 4 ranges, HYPE 68.83 |
| Project X 0.05% ±20%, own rule | $48.07 | $0.9451 (2.100%, 81.2%/yr) | 6.832% | 264.2% | $48.04 (6.748%) | in range -237510..-233440, 1 range, HYPE 68.83 |
| Project X 0.3% ±10%, own rule | $47.76 | $2.2095 (4.910%, 189.9%/yr) | 6.130% | 237.0% | $48.07 (6.812%) | in range -235620..-233580, 4 ranges, HYPE 68.77 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7670 (1.704%, 65.9%/yr) | -0.499% | -19.3% | $45.00 (0.000%) | LP fees $0.7876 + funding $0.0345 − hedge fees $0.0551 (77 trades); short 0.1331 vs LP 0.1360 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.87 | $1.7386 (3.864%, 149.4%/yr) | -0.286% | -11.1% | $45.00 (0.000%) | LP fees $1.8245 + funding $0.0402 − hedge fees $0.1261 (116 trades); short 0.1347 vs LP 0.1437 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0008 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0471 (0.105%, 4.0%/yr) | 0.105% | 4.0% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0482 (0.107%, 4.1%/yr) | 0.107% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.17% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0480 (0.107%, 4.1%/yr) | 0.107% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.84% realised 24h, HyperLend 4.17% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
