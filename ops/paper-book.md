# Paper book, junior strategies

Marked 2026-12-05T01:08:40Z, 13.35 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.79 | $1.9111 (4.231%, 115.7%/yr) | -5.256% | -143.7% | $44.72 (-0.977%) | in range -236260..-234240, 8 ranges, HYPE 59.23 |
| Nest ±20%, own rule | $42.49 | $1.2334 (2.741%, 75.0%/yr) | -5.573% | -152.4% | $44.56 (-0.984%) | in range -237970..-233900, 3 ranges, HYPE 59.23 |
| Project X 0.05% ±10%, own rule | $42.29 | $3.4980 (7.773%, 212.6%/yr) | -6.028% | -164.9% | $44.59 (-0.913%) | in range -236510..-234500, 9 ranges, HYPE 59.54 |
| Project X 0.05% ±20%, own rule | $43.06 | $1.7898 (3.977%, 108.8%/yr) | -4.313% | -118.0% | $44.59 (-0.913%) | in range -237910..-233850, 3 ranges, HYPE 59.54 |
| Project X 0.3% ±10%, own rule | $42.26 | $4.4870 (9.971%, 272.7%/yr) | -6.085% | -166.4% | $44.61 (-0.859%) | in range -236520..-234480, 9 ranges, HYPE 59.48 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.59 | $1.4665 (3.259%, 89.1%/yr) | -0.908% | -24.8% | $45.00 (0.000%) | LP fees $1.5047 + funding $0.0548 − hedge fees $0.0930 (117 trades); short 0.2914 vs LP 0.2910 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $3.5913 (7.981%, 218.3%/yr) | -1.185% | -32.4% | $45.00 (0.000%) | LP fees $3.7426 + funding $0.0650 − hedge fees $0.2164 (176 trades); short 0.3138 vs LP 0.3167 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0234 (-0.052%, -1.4%/yr) | -0.052% | -1.4% | $45.00 (0.000%) | Hypercore reports 8.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0885 (0.197%, 5.4%/yr) | 0.197% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0709 (0.157%, 4.3%/yr) | 0.157% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.51% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0873 (0.194%, 5.3%/yr) | 0.194% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.22% realised 24h, HyperLend 4.51% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
