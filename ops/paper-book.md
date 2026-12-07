# Paper book, junior strategies

Marked 2026-12-07T19:47:08Z, 16.12 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.61 | $2.0834 (4.613%, 104.4%/yr) | -10.086% | -228.3% | $44.38 (-1.737%) | in range -236040..-234020, 12 ranges, HYPE 58.31 |
| Nest ±20%, own rule | $42.38 | $1.4279 (3.173%, 71.8%/yr) | -5.829% | -132.0% | $44.21 (-1.746%) | in range -237970..-233900, 3 ranges, HYPE 58.31 |
| Project X 0.05% ±10%, own rule | $41.70 | $4.6343 (10.299%, 233.2%/yr) | -7.330% | -165.9% | $44.11 (-1.973%) | in range -236620..-234600, 11 ranges, HYPE 58.26 |
| Project X 0.05% ±20%, own rule | $43.19 | $2.3595 (5.243%, 118.7%/yr) | -4.025% | -91.1% | $44.11 (-1.973%) | in range -237910..-233850, 3 ranges, HYPE 58.26 |
| Project X 0.3% ±10%, own rule | $43.26 | $5.9603 (13.245%, 299.9%/yr) | -3.875% | -87.7% | $44.16 (-1.868%) | in range -236520..-234480, 9 ranges, HYPE 58.26 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.47 | $1.9616 (4.359%, 98.7%/yr) | -1.185% | -26.8% | $45.00 (0.000%) | LP fees $2.0094 + funding $0.0699 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3282 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.42 | $4.8455 (10.768%, 243.8%/yr) | -1.293% | -29.3% | $45.00 (0.000%) | LP fees $5.0395 + funding $0.0814 − hedge fees $0.2754 (226 trades); short 0.3915 vs LP 0.3901 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0040 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1084 (0.241%, 5.5%/yr) | 0.241% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0905 (0.201%, 4.6%/yr) | 0.201% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 7.12% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1099 (0.244%, 5.5%/yr) | 0.244% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 7.12% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
