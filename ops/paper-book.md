# Paper book, junior strategies

Marked 2026-12-07T18:31:28Z, 16.07 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.07 | $2.0831 (4.612%, 104.8%/yr) | -9.065% | -205.9% | $44.70 (-1.025%) | in range -236040..-234020, 12 ranges, HYPE 59.17 |
| Nest ±20%, own rule | $42.67 | $1.4268 (3.171%, 72.0%/yr) | -5.185% | -117.8% | $44.54 (-1.032%) | in range -237970..-233900, 3 ranges, HYPE 59.17 |
| Project X 0.05% ±10%, own rule | $42.02 | $4.6292 (10.287%, 233.7%/yr) | -6.617% | -150.3% | $44.44 (-1.235%) | in range -236620..-234600, 11 ranges, HYPE 59.15 |
| Project X 0.05% ±20%, own rule | $43.50 | $2.3631 (5.251%, 119.3%/yr) | -3.325% | -75.5% | $44.44 (-1.235%) | in range -237910..-233850, 3 ranges, HYPE 59.15 |
| Project X 0.3% ±10%, own rule | $43.64 | $5.9654 (13.257%, 301.1%/yr) | -3.016% | -68.5% | $44.51 (-1.080%) | in range -236520..-234480, 9 ranges, HYPE 59.21 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.45 | $1.9646 (4.366%, 99.2%/yr) | -1.226% | -27.9% | $45.00 (0.000%) | LP fees $2.0126 + funding $0.0697 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3052 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.38 | $4.8498 (10.777%, 244.8%/yr) | -1.368% | -31.1% | $45.00 (0.000%) | LP fees $5.0441 + funding $0.0811 − hedge fees $0.2754 (226 trades); short 0.3915 vs LP 0.3412 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0045 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1081 (0.240%, 5.5%/yr) | 0.240% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0900 (0.200%, 4.5%/yr) | 0.200% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.06% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1094 (0.243%, 5.5%/yr) | 0.243% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 5.03% realised 24h, HyperLend 7.06% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
