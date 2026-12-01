# Paper book, junior strategies

Marked 2026-12-01T20:59:09Z, 10.17 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.51 | $1.6286 (3.606%, 129.4%/yr) | 2.976% | 106.8% | $48.07 (6.440%) | in range -234850..-232840, 5 ranges, HYPE 68.20 |
| Nest ±20%, own rule | $47.24 | $0.8702 (1.934%, 69.4%/yr) | 4.970% | 178.3% | $47.90 (6.444%) | in range -235920..-231850, 2 ranges, HYPE 68.20 |
| Project X 0.05% ±10%, own rule | $47.03 | $2.0453 (4.545%, 163.1%/yr) | 4.509% | 161.8% | $47.79 (6.205%) | in range -234910..-232900, 5 ranges, HYPE 68.17 |
| Project X 0.05% ±20%, own rule | $47.28 | $1.0513 (2.336%, 83.8%/yr) | 5.060% | 181.5% | $47.79 (6.205%) | in range -235870..-231810, 2 ranges, HYPE 68.17 |
| Project X 0.3% ±10%, own rule | $47.37 | $2.4436 (5.430%, 194.8%/yr) | 5.265% | 188.9% | $47.88 (6.394%) | in range -234840..-232800, 5 ranges, HYPE 68.26 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8470 (1.882%, 67.5%/yr) | -0.552% | -19.8% | $45.00 (0.000%) | LP fees $0.8731 + funding $0.0372 − hedge fees $0.0633 (86 trades); short 0.3085 vs LP 0.3197 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.97 | $1.9159 (4.258%, 152.8%/yr) | -0.066% | -2.4% | $45.00 (0.000%) | LP fees $2.0094 + funding $0.0434 − hedge fees $0.1369 (126 trades); short 0.3281 vs LP 0.3466 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0002 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0542 (0.120%, 4.3%/yr) | 0.120% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0531 (0.118%, 4.2%/yr) | 0.118% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 6.47% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0529 (0.118%, 4.2%/yr) | 0.118% | 4.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.74% realised 24h, HyperLend 6.47% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
