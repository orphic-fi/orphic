# Paper book, junior strategies

Marked 2026-12-06T22:33:43Z, 15.24 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.38 | $2.0743 (4.593%, 110.0%/yr) | -6.170% | -147.8% | $45.93 (1.686%) | in range -236040..-234020, 12 ranges, HYPE 62.45 |
| Nest ±20%, own rule | $43.55 | $1.3974 (3.105%, 74.4%/yr) | -3.211% | -76.9% | $45.76 (1.682%) | in range -237970..-233900, 3 ranges, HYPE 62.45 |
| Project X 0.05% ±10%, own rule | $42.62 | $4.3791 (9.731%, 233.1%/yr) | -5.290% | -126.7% | $45.75 (1.668%) | in range -236620..-234600, 11 ranges, HYPE 62.67 |
| Project X 0.05% ±20%, own rule | $44.41 | $2.2626 (5.028%, 120.4%/yr) | -1.308% | -31.3% | $45.75 (1.668%) | in range -237910..-233850, 3 ranges, HYPE 62.67 |
| Project X 0.3% ±10%, own rule | $44.37 | $5.7287 (12.730%, 304.9%/yr) | -1.400% | -33.5% | $45.82 (1.825%) | in range -236520..-234480, 9 ranges, HYPE 62.73 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.8819 (4.182%, 100.2%/yr) | -1.091% | -26.1% | $45.00 (0.000%) | LP fees $1.9236 + funding $0.0681 − hedge fees $0.1098 (138 trades); short 0.2103 vs LP 0.2187 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.51 | $4.6575 (10.350%, 247.9%/yr) | -1.099% | -26.3% | $45.00 (0.000%) | LP fees $4.8357 + funding $0.0795 − hedge fees $0.2576 (209 trades); short 0.1511 vs LP 0.1690 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0050 (-0.011%, -0.3%/yr) | -0.011% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1030 (0.229%, 5.5%/yr) | 0.229% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0854 (0.190%, 4.5%/yr) | 0.190% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1038 (0.231%, 5.5%/yr) | 0.231% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.00% realised 24h, HyperLend 3.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
