# Paper book, junior strategies

Marked 2026-12-07T16:58:55Z, 16.01 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.76 | $2.0821 (4.610%, 105.1%/yr) | -9.751% | -222.4% | $44.49 (-1.498%) | in range -236040..-234020, 12 ranges, HYPE 58.59 |
| Nest ±20%, own rule | $42.47 | $1.4235 (3.163%, 72.1%/yr) | -5.617% | -128.1% | $44.32 (-1.506%) | in range -237970..-233900, 3 ranges, HYPE 58.59 |
| Project X 0.05% ±10%, own rule | $41.63 | $4.6063 (10.236%, 233.4%/yr) | -7.496% | -171.0% | $44.07 (-2.071%) | in range -236620..-234600, 11 ranges, HYPE 58.14 |
| Project X 0.05% ±20%, own rule | $43.13 | $2.3446 (5.210%, 118.8%/yr) | -4.154% | -94.7% | $44.07 (-2.071%) | in range -237910..-233850, 3 ranges, HYPE 58.14 |
| Project X 0.3% ±10%, own rule | $43.22 | $5.9288 (13.175%, 300.5%/yr) | -3.965% | -90.4% | $44.15 (-1.885%) | in range -236520..-234480, 9 ranges, HYPE 58.24 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.46 | $1.9488 (4.331%, 98.8%/yr) | -1.206% | -27.5% | $45.00 (0.000%) | LP fees $1.9963 + funding $0.0693 − hedge fees $0.1167 (150 trades); short 0.2940 vs LP 0.3312 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.39 | $4.8189 (10.709%, 244.2%/yr) | -1.350% | -30.8% | $45.00 (0.000%) | LP fees $5.0118 + funding $0.0806 − hedge fees $0.2736 (225 trades); short 0.3200 vs LP 0.3909 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0003 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1078 (0.239%, 5.5%/yr) | 0.239% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0895 (0.199%, 4.5%/yr) | 0.199% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.37% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1089 (0.242%, 5.5%/yr) | 0.242% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 5.03% realised 24h, HyperLend 7.37% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
