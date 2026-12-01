# Paper book, junior strategies

Marked 2026-12-01T11:15:58Z, 9.77 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.31 | $1.5154 (3.355%, 125.4%/yr) | 4.745% | 177.3% | $48.95 (8.387%) | in range -234850..-232840, 5 ranges, HYPE 70.56 |
| Nest ±20%, own rule | $48.21 | $0.8105 (1.801%, 67.3%/yr) | 7.123% | 266.2% | $48.78 (8.394%) | in range -237550..-233480, 1 range, HYPE 70.56 |
| Project X 0.05% ±10%, own rule | $47.75 | $1.9205 (4.268%, 159.5%/yr) | 6.111% | 228.4% | $48.65 (8.108%) | in range -234910..-232900, 5 ranges, HYPE 70.48 |
| Project X 0.05% ±20%, own rule | $48.34 | $0.9827 (2.184%, 81.6%/yr) | 7.417% | 277.2% | $48.65 (8.108%) | in range -237510..-233440, 1 range, HYPE 70.48 |
| Project X 0.3% ±10%, own rule | $48.03 | $2.2742 (5.054%, 188.9%/yr) | 6.726% | 251.4% | $48.64 (8.089%) | in range -235620..-233580, 4 ranges, HYPE 70.31 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7978 (1.773%, 66.2%/yr) | -0.490% | -18.3% | $45.00 (0.000%) | LP fees $0.8189 + funding $0.0354 − hedge fees $0.0565 (81 trades); short 0.1157 vs LP 0.1039 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.90 | $1.7904 (3.979%, 148.7%/yr) | -0.228% | -8.5% | $45.00 (0.000%) | LP fees $1.8774 + funding $0.0411 − hedge fees $0.1282 (121 trades); short 0.1044 vs LP 0.0839 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0003 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0499 (0.111%, 4.1%/yr) | 0.111% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0501 (0.111%, 4.2%/yr) | 0.111% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0499 (0.111%, 4.1%/yr) | 0.111% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.83% realised 24h, HyperLend 5.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
