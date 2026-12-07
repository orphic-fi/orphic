# Paper book, junior strategies

Marked 2026-12-07T14:12:16Z, 15.89 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.85 | $2.0802 (4.606%, 105.8%/yr) | -9.562% | -219.6% | $44.56 (-1.346%) | in range -236040..-234020, 12 ranges, HYPE 58.78 |
| Nest ±20%, own rule | $42.53 | $1.4170 (3.149%, 72.3%/yr) | -5.493% | -126.2% | $44.39 (-1.354%) | in range -237970..-233900, 3 ranges, HYPE 58.78 |
| Project X 0.05% ±10%, own rule | $41.80 | $4.5562 (10.125%, 232.6%/yr) | -7.103% | -163.2% | $44.29 (-1.578%) | in range -236620..-234600, 11 ranges, HYPE 58.73 |
| Project X 0.05% ±20%, own rule | $43.32 | $2.3237 (5.164%, 118.6%/yr) | -3.728% | -85.6% | $44.29 (-1.578%) | in range -237910..-233850, 3 ranges, HYPE 58.73 |
| Project X 0.3% ±10%, own rule | $43.30 | $5.8682 (13.040%, 299.5%/yr) | -3.775% | -86.7% | $44.28 (-1.597%) | in range -236520..-234480, 9 ranges, HYPE 58.59 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.47 | $1.9305 (4.290%, 98.5%/yr) | -1.170% | -26.9% | $45.00 (0.000%) | LP fees $1.9777 + funding $0.0688 − hedge fees $0.1160 (149 trades); short 0.3194 vs LP 0.3156 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.39 | $4.7662 (10.592%, 243.3%/yr) | -1.347% | -30.9% | $45.00 (0.000%) | LP fees $4.9585 + funding $0.0801 − hedge fees $0.2723 (223 trades); short 0.3653 vs LP 0.3724 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0028 (-0.006%, -0.1%/yr) | -0.006% | -0.1% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1071 (0.238%, 5.5%/yr) | 0.238% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0885 (0.197%, 4.5%/yr) | 0.197% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.59% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1079 (0.240%, 5.5%/yr) | 0.240% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 5.03% realised 24h, HyperLend 7.59% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
