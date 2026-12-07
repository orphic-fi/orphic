# Paper book, junior strategies

Marked 2026-12-07T17:45:13Z, 16.04 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.79 | $2.0827 (4.611%, 104.9%/yr) | -9.690% | -220.5% | $44.50 (-1.462%) | in range -236040..-234020, 12 ranges, HYPE 58.64 |
| Nest ±20%, own rule | $42.49 | $1.4253 (3.167%, 72.1%/yr) | -5.580% | -127.0% | $44.34 (-1.470%) | in range -237970..-233900, 3 ranges, HYPE 58.64 |
| Project X 0.05% ±10%, own rule | $41.78 | $4.6152 (10.256%, 233.4%/yr) | -7.147% | -162.7% | $44.21 (-1.754%) | in range -236620..-234600, 11 ranges, HYPE 58.52 |
| Project X 0.05% ±20%, own rule | $43.28 | $2.3517 (5.226%, 118.9%/yr) | -3.832% | -87.2% | $44.21 (-1.754%) | in range -237910..-233850, 3 ranges, HYPE 58.52 |
| Project X 0.3% ±10%, own rule | $43.31 | $5.9374 (13.194%, 300.3%/yr) | -3.756% | -85.5% | $44.23 (-1.718%) | in range -236520..-234480, 9 ranges, HYPE 58.44 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.46 | $1.9543 (4.343%, 98.8%/yr) | -1.211% | -27.6% | $45.00 (0.000%) | LP fees $2.0025 + funding $0.0695 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3213 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.39 | $4.8248 (10.722%, 244.0%/yr) | -1.347% | -30.7% | $45.00 (0.000%) | LP fees $5.0194 + funding $0.0809 − hedge fees $0.2754 (226 trades); short 0.3915 vs LP 0.3805 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0001 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1079 (0.240%, 5.5%/yr) | 0.240% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0897 (0.199%, 4.5%/yr) | 0.199% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.40% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1092 (0.243%, 5.5%/yr) | 0.243% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 7.40% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
