# Paper book, junior strategies

Marked 2026-12-07T08:28:25Z, 15.65 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.36 | $2.0786 (4.602%, 107.3%/yr) | -6.210% | -144.8% | $45.87 (1.567%) | in range -236040..-234020, 12 ranges, HYPE 62.30 |
| Nest ±20%, own rule | $43.53 | $1.4116 (3.137%, 73.2%/yr) | -3.256% | -75.9% | $45.70 (1.563%) | in range -237970..-233900, 3 ranges, HYPE 62.30 |
| Project X 0.05% ±10%, own rule | $42.72 | $4.5021 (10.005%, 233.3%/yr) | -5.063% | -118.1% | $45.70 (1.553%) | in range -236620..-234600, 11 ranges, HYPE 62.53 |
| Project X 0.05% ±20%, own rule | $44.44 | $2.3231 (5.163%, 120.4%/yr) | -1.249% | -29.1% | $45.70 (1.553%) | in range -237910..-233850, 3 ranges, HYPE 62.53 |
| Project X 0.3% ±10%, own rule | $44.46 | $5.8659 (13.035%, 304.0%/yr) | -1.191% | -27.8% | $45.73 (1.633%) | in range -236520..-234480, 9 ranges, HYPE 62.50 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.9332 (4.296%, 100.2%/yr) | -1.085% | -25.3% | $45.00 (0.000%) | LP fees $1.9772 + funding $0.0690 − hedge fees $0.1130 (144 trades); short 0.2306 vs LP 0.2224 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $4.7699 (10.600%, 247.2%/yr) | -1.171% | -27.3% | $45.00 (0.000%) | LP fees $4.9565 + funding $0.0803 − hedge fees $0.2668 (218 trades); short 0.1921 vs LP 0.1808 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0036 (-0.008%, -0.2%/yr) | -0.008% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1055 (0.235%, 5.5%/yr) | 0.235% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0873 (0.194%, 4.5%/yr) | 0.194% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1064 (0.236%, 5.5%/yr) | 0.236% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.99% realised 24h, HyperLend 3.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
