# Paper book, junior strategies

Marked 2026-12-05T23:39:51Z, 14.28 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.12 | $2.0552 (4.550%, 116.3%/yr) | -6.730% | -172.0% | $44.43 (-1.622%) | in range -237250..-235240, 10 ranges, HYPE 58.44 |
| Nest ±20%, own rule | $42.36 | $1.3598 (3.022%, 77.2%/yr) | -5.874% | -150.1% | $44.27 (-1.631%) | in range -237970..-233900, 3 ranges, HYPE 58.44 |
| Project X 0.05% ±10%, own rule | $41.27 | $4.1055 (9.123%, 233.1%/yr) | -8.292% | -211.9% | $44.21 (-1.767%) | in range -236620..-234600, 11 ranges, HYPE 58.51 |
| Project X 0.05% ±20%, own rule | $43.02 | $2.0969 (4.660%, 119.1%/yr) | -4.410% | -112.7% | $44.21 (-1.767%) | in range -237910..-233850, 3 ranges, HYPE 58.51 |
| Project X 0.3% ±10%, own rule | $42.74 | $5.3819 (11.960%, 305.6%/yr) | -5.016% | -128.2% | $44.22 (-1.742%) | in range -236520..-234480, 9 ranges, HYPE 58.41 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.7377 (3.861%, 98.7%/yr) | -1.039% | -26.5% | $45.00 (0.000%) | LP fees $1.7768 + funding $0.0638 − hedge fees $0.1029 (127 trades); short 0.3114 vs LP 0.3198 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.55 | $4.3643 (9.699%, 247.8%/yr) | -1.001% | -25.6% | $45.00 (0.000%) | LP fees $4.5304 + funding $0.0753 − hedge fees $0.2414 (193 trades); short 0.3491 vs LP 0.3779 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0069 (-0.015%, -0.4%/yr) | -0.015% | -0.4% | $45.00 (0.000%) | Hypercore reports 9.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0971 (0.216%, 5.5%/yr) | 0.216% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0794 (0.176%, 4.5%/yr) | 0.176% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0972 (0.216%, 5.5%/yr) | 0.216% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.68% realised 24h, HyperLend 7.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
