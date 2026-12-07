# Paper book, junior strategies

Marked 2026-12-07T21:18:17Z, 16.19 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.32 | $2.0958 (4.640%, 104.6%/yr) | -10.720% | -241.7% | $44.27 (-1.988%) | in range -236890..-234870, 13 ranges, HYPE 58.00 |
| Nest ±20%, own rule | $42.28 | $1.4380 (3.196%, 72.1%/yr) | -6.046% | -136.3% | $44.10 (-1.997%) | in range -237970..-233900, 3 ranges, HYPE 58.00 |
| Project X 0.05% ±10%, own rule | $41.59 | $4.6478 (10.328%, 232.9%/yr) | -7.574% | -170.8% | $44.00 (-2.227%) | in range -236620..-234600, 11 ranges, HYPE 57.95 |
| Project X 0.05% ±20%, own rule | $43.08 | $2.3640 (5.253%, 118.5%/yr) | -4.266% | -96.2% | $44.00 (-2.227%) | in range -237910..-233850, 3 ranges, HYPE 57.95 |
| Project X 0.3% ±10%, own rule | $43.07 | $5.9698 (13.266%, 299.2%/yr) | -4.300% | -97.0% | $43.99 (-2.244%) | in range -236520..-234480, 9 ranges, HYPE 57.80 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.47 | $1.9662 (4.369%, 98.5%/yr) | -1.169% | -26.4% | $45.00 (0.000%) | LP fees $2.0134 + funding $0.0704 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3363 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.43 | $4.8537 (10.786%, 243.2%/yr) | -1.277% | -28.8% | $45.00 (0.000%) | LP fees $5.0479 + funding $0.0820 − hedge fees $0.2761 (227 trades); short 0.4191 vs LP 0.4139 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0045 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1088 (0.242%, 5.5%/yr) | 0.242% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0910 (0.202%, 4.6%/yr) | 0.202% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 7.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1104 (0.245%, 5.5%/yr) | 0.245% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 7.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
