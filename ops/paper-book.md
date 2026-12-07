# Paper book, junior strategies

Marked 2026-12-07T21:02:52Z, 16.17 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.30 | $2.0935 (4.635%, 104.6%/yr) | -10.774% | -243.1% | $44.24 (-2.042%) | in range -236890..-234870, 13 ranges, HYPE 57.94 |
| Nest ±20%, own rule | $42.25 | $1.4365 (3.192%, 72.0%/yr) | -6.102% | -137.7% | $44.08 (-2.051%) | in range -237970..-233900, 3 ranges, HYPE 57.94 |
| Project X 0.05% ±10%, own rule | $41.53 | $4.6452 (10.323%, 232.9%/yr) | -7.709% | -174.0% | $43.95 (-2.344%) | in range -236620..-234600, 11 ranges, HYPE 57.81 |
| Project X 0.05% ±20%, own rule | $43.03 | $2.3618 (5.248%, 118.4%/yr) | -4.388% | -99.0% | $43.95 (-2.344%) | in range -237910..-233850, 3 ranges, HYPE 57.81 |
| Project X 0.3% ±10%, own rule | $43.07 | $5.9691 (13.265%, 299.3%/yr) | -4.282% | -96.6% | $44.00 (-2.228%) | in range -236520..-234480, 9 ranges, HYPE 57.82 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.47 | $1.9642 (4.365%, 98.5%/yr) | -1.172% | -26.5% | $45.00 (0.000%) | LP fees $2.0114 + funding $0.0704 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3400 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.42 | $4.8532 (10.785%, 243.4%/yr) | -1.280% | -28.9% | $45.00 (0.000%) | LP fees $5.0473 + funding $0.0820 − hedge fees $0.2761 (227 trades); short 0.4191 vs LP 0.4129 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0046 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1088 (0.242%, 5.5%/yr) | 0.242% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0909 (0.202%, 4.6%/yr) | 0.202% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 7.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1103 (0.245%, 5.5%/yr) | 0.245% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 7.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
