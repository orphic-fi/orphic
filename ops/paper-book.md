# Paper book, junior strategies

Marked 2026-12-05T06:10:14Z, 13.56 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.58 | $1.9630 (4.346%, 117.0%/yr) | -5.723% | -154.1% | $44.62 (-1.204%) | in range -236650..-234640, 9 ranges, HYPE 58.95 |
| Nest ±20%, own rule | $42.44 | $1.2675 (2.817%, 75.8%/yr) | -5.697% | -153.4% | $44.45 (-1.212%) | in range -237970..-233900, 3 ranges, HYPE 58.95 |
| Project X 0.05% ±10%, own rule | $42.34 | $3.6574 (8.128%, 218.9%/yr) | -5.920% | -159.4% | $44.48 (-1.165%) | in range -236510..-234500, 9 ranges, HYPE 59.24 |
| Project X 0.05% ±20%, own rule | $43.04 | $1.8669 (4.149%, 111.7%/yr) | -4.364% | -117.5% | $44.48 (-1.165%) | in range -237910..-233850, 3 ranges, HYPE 59.24 |
| Project X 0.3% ±10%, own rule | $42.38 | $4.7198 (10.488%, 282.4%/yr) | -5.813% | -156.5% | $44.50 (-1.108%) | in range -236520..-234480, 9 ranges, HYPE 59.18 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.62 | $1.5370 (3.416%, 92.0%/yr) | -0.852% | -22.9% | $45.00 (0.000%) | LP fees $1.5731 + funding $0.0587 − hedge fees $0.0948 (119 trades); short 0.2973 vs LP 0.2993 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.55 | $3.7954 (8.434%, 227.1%/yr) | -1.000% | -26.9% | $45.00 (0.000%) | LP fees $3.9475 + funding $0.0695 − hedge fees $0.2217 (180 trades); short 0.3376 vs LP 0.3336 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0192 (-0.043%, -1.2%/yr) | -0.043% | -1.2% | $45.00 (0.000%) | Hypercore reports 9.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0909 (0.202%, 5.4%/yr) | 0.202% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0721 (0.160%, 4.3%/yr) | 0.160% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0896 (0.199%, 5.4%/yr) | 0.199% | 5.4% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.70% realised 24h, HyperLend 4.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
