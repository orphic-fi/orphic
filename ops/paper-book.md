# Paper book, junior strategies

Marked 2026-12-01T18:10:39Z, 10.06 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.74 | $1.6020 (3.547%, 128.8%/yr) | 3.491% | 126.7% | $48.30 (6.941%) | in range -234850..-232840, 5 ranges, HYPE 68.81 |
| Nest ±20%, own rule | $47.46 | $0.8562 (1.903%, 69.1%/yr) | 5.478% | 198.8% | $48.13 (6.946%) | in range -235920..-231850, 2 ranges, HYPE 68.81 |
| Project X 0.05% ±10%, own rule | $47.23 | $2.0282 (4.507%, 163.6%/yr) | 4.952% | 179.8% | $47.99 (6.641%) | in range -234910..-232900, 5 ranges, HYPE 68.70 |
| Project X 0.05% ±20%, own rule | $47.48 | $1.0429 (2.317%, 84.1%/yr) | 5.521% | 200.4% | $47.99 (6.641%) | in range -235870..-231810, 2 ranges, HYPE 68.70 |
| Project X 0.3% ±10%, own rule | $47.60 | $2.4260 (5.391%, 195.7%/yr) | 5.781% | 209.9% | $48.09 (6.875%) | in range -234840..-232800, 5 ranges, HYPE 68.84 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8400 (1.867%, 67.8%/yr) | -0.560% | -20.3% | $45.00 (0.000%) | LP fees $0.8666 + funding $0.0367 − hedge fees $0.0633 (86 trades); short 0.3085 vs LP 0.3099 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.96 | $1.9016 (4.226%, 153.4%/yr) | -0.089% | -3.2% | $45.00 (0.000%) | LP fees $1.9956 + funding $0.0428 − hedge fees $0.1369 (126 trades); short 0.3281 vs LP 0.3243 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0000 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0534 (0.119%, 4.3%/yr) | 0.119% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0523 (0.116%, 4.2%/yr) | 0.116% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.82% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0522 (0.116%, 4.2%/yr) | 0.116% | 4.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.57% realised 24h, HyperLend 5.82% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
