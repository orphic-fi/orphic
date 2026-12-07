# Paper book, junior strategies

Marked 2026-12-07T18:00:39Z, 16.05 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.57 | $2.0827 (4.611%, 104.9%/yr) | -10.164% | -231.2% | $44.36 (-1.781%) | in range -236040..-234020, 12 ranges, HYPE 58.25 |
| Nest ±20%, own rule | $42.36 | $1.4255 (3.168%, 72.0%/yr) | -5.876% | -133.7% | $44.19 (-1.790%) | in range -237970..-233900, 3 ranges, HYPE 58.25 |
| Project X 0.05% ±10%, own rule | $41.59 | $4.6155 (10.257%, 233.3%/yr) | -7.575% | -172.3% | $44.03 (-2.163%) | in range -236620..-234600, 11 ranges, HYPE 58.03 |
| Project X 0.05% ±20%, own rule | $43.09 | $2.3485 (5.219%, 118.7%/yr) | -4.236% | -96.3% | $44.03 (-2.163%) | in range -237910..-233850, 3 ranges, HYPE 58.03 |
| Project X 0.3% ±10%, own rule | $43.16 | $5.9357 (13.190%, 300.0%/yr) | -4.097% | -93.2% | $44.09 (-2.012%) | in range -236520..-234480, 9 ranges, HYPE 58.09 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.46 | $1.9517 (4.337%, 98.6%/yr) | -1.202% | -27.3% | $45.00 (0.000%) | LP fees $1.9996 + funding $0.0697 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3341 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.40 | $4.8236 (10.719%, 243.8%/yr) | -1.338% | -30.4% | $45.00 (0.000%) | LP fees $5.0179 + funding $0.0811 − hedge fees $0.2754 (226 trades); short 0.3915 vs LP 0.3989 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0048 (-0.011%, -0.2%/yr) | -0.011% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1080 (0.240%, 5.5%/yr) | 0.240% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0899 (0.200%, 4.5%/yr) | 0.200% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.07% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1093 (0.243%, 5.5%/yr) | 0.243% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 5.03% realised 24h, HyperLend 7.07% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
