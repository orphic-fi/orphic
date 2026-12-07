# Paper book, junior strategies

Marked 2026-12-07T12:55:14Z, 15.84 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.29 | $2.0795 (4.604%, 106.1%/yr) | -8.577% | -197.7% | $44.89 (-0.617%) | in range -236040..-234020, 12 ranges, HYPE 59.66 |
| Nest ±20%, own rule | $42.81 | $1.4146 (3.143%, 72.5%/yr) | -4.863% | -112.1% | $44.72 (-0.624%) | in range -237970..-233900, 3 ranges, HYPE 59.66 |
| Project X 0.05% ±10%, own rule | $42.03 | $4.5376 (10.083%, 232.4%/yr) | -6.605% | -152.2% | $44.55 (-0.993%) | in range -236620..-234600, 11 ranges, HYPE 59.44 |
| Project X 0.05% ±20%, own rule | $43.56 | $2.3194 (5.154%, 118.8%/yr) | -3.206% | -73.9% | $44.55 (-0.993%) | in range -237910..-233850, 3 ranges, HYPE 59.44 |
| Project X 0.3% ±10%, own rule | $43.67 | $5.8643 (13.032%, 300.4%/yr) | -2.960% | -68.2% | $44.64 (-0.791%) | in range -236520..-234480, 9 ranges, HYPE 59.56 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.48 | $1.9279 (4.284%, 98.7%/yr) | -1.160% | -26.7% | $45.00 (0.000%) | LP fees $1.9739 + funding $0.0684 − hedge fees $0.1143 (147 trades); short 0.2547 vs LP 0.2974 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.42 | $4.7656 (10.590%, 244.1%/yr) | -1.299% | -29.9% | $45.00 (0.000%) | LP fees $4.9550 + funding $0.0797 − hedge fees $0.2691 (221 trades); short 0.2420 vs LP 0.3228 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0036 (-0.008%, -0.2%/yr) | -0.008% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1067 (0.237%, 5.5%/yr) | 0.237% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0882 (0.196%, 4.5%/yr) | 0.196% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1075 (0.239%, 5.5%/yr) | 0.239% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.03% realised 24h, HyperLend 3.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
