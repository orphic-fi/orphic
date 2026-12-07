# Paper book, junior strategies

Marked 2026-12-07T01:51:36Z, 15.38 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.90 | $2.0754 (4.595%, 109.1%/yr) | -7.220% | -171.4% | $45.43 (0.586%) | in range -236040..-234020, 12 ranges, HYPE 61.12 |
| Nest ±20%, own rule | $43.22 | $1.4010 (3.113%, 73.9%/yr) | -3.952% | -93.8% | $45.26 (0.581%) | in range -237970..-233900, 3 ranges, HYPE 61.12 |
| Project X 0.05% ±10%, own rule | $42.40 | $4.4089 (9.798%, 232.6%/yr) | -5.778% | -137.2% | $45.24 (0.538%) | in range -236620..-234600, 11 ranges, HYPE 61.30 |
| Project X 0.05% ±20%, own rule | $44.06 | $2.2680 (5.040%, 119.6%/yr) | -2.079% | -49.4% | $45.24 (0.538%) | in range -237910..-233850, 3 ranges, HYPE 61.30 |
| Project X 0.3% ±10%, own rule | $44.06 | $5.7500 (12.778%, 303.3%/yr) | -2.094% | -49.7% | $45.26 (0.569%) | in range -236520..-234480, 9 ranges, HYPE 61.21 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.8860 (4.191%, 99.5%/yr) | -1.096% | -26.0% | $45.00 (0.000%) | LP fees $1.9283 + funding $0.0686 − hedge fees $0.1109 (140 trades); short 0.2509 vs LP 0.2513 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.48 | $4.6731 (10.385%, 246.5%/yr) | -1.163% | -27.6% | $45.00 (0.000%) | LP fees $4.8544 + funding $0.0799 − hedge fees $0.2612 (212 trades); short 0.2294 vs LP 0.2411 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0046 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1038 (0.231%, 5.5%/yr) | 0.231% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0861 (0.191%, 4.5%/yr) | 0.191% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.75% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1046 (0.233%, 5.5%/yr) | 0.233% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.00% realised 24h, HyperLend 3.75% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
