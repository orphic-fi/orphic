# Paper book, junior strategies

Marked 2026-12-07T17:14:23Z, 16.02 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.72 | $2.0824 (4.611%, 105.1%/yr) | -9.841% | -224.3% | $44.46 (-1.562%) | in range -236040..-234020, 12 ranges, HYPE 58.52 |
| Nest ±20%, own rule | $42.45 | $1.4243 (3.165%, 72.1%/yr) | -5.674% | -129.3% | $44.29 (-1.570%) | in range -237970..-233900, 3 ranges, HYPE 58.52 |
| Project X 0.05% ±10%, own rule | $41.73 | $4.6102 (10.245%, 233.5%/yr) | -7.265% | -165.6% | $44.16 (-1.859%) | in range -236620..-234600, 11 ranges, HYPE 58.39 |
| Project X 0.05% ±20%, own rule | $43.23 | $2.3484 (5.219%, 118.9%/yr) | -3.940% | -89.8% | $44.16 (-1.859%) | in range -237910..-233850, 3 ranges, HYPE 58.39 |
| Project X 0.3% ±10%, own rule | $43.22 | $5.9297 (13.177%, 300.3%/yr) | -3.955% | -90.1% | $44.15 (-1.878%) | in range -236520..-234480, 9 ranges, HYPE 58.25 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.45 | $1.9513 (4.336%, 98.8%/yr) | -1.212% | -27.6% | $45.00 (0.000%) | LP fees $1.9996 + funding $0.0695 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3245 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.39 | $4.8181 (10.707%, 244.0%/yr) | -1.354% | -30.9% | $45.00 (0.000%) | LP fees $5.0127 + funding $0.0809 − hedge fees $0.2754 (226 trades); short 0.3915 vs LP 0.3905 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0001 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1078 (0.240%, 5.5%/yr) | 0.240% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0895 (0.199%, 4.5%/yr) | 0.199% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.37% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1090 (0.242%, 5.5%/yr) | 0.242% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 7.37% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
