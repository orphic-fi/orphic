# Paper book, junior strategies

Marked 2026-12-01T16:39:22Z, 9.99 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.70 | $1.5845 (3.508%, 128.2%/yr) | 3.391% | 123.9% | $48.27 (6.888%) | in range -234850..-232840, 5 ranges, HYPE 68.74 |
| Nest ±20%, own rule | $47.43 | $0.8470 (1.882%, 68.8%/yr) | 5.401% | 197.3% | $48.10 (6.893%) | in range -235920..-231850, 2 ranges, HYPE 68.74 |
| Project X 0.05% ±10%, own rule | $47.20 | $2.0171 (4.483%, 163.7%/yr) | 4.888% | 178.6% | $47.97 (6.605%) | in range -234910..-232900, 5 ranges, HYPE 68.66 |
| Project X 0.05% ±20%, own rule | $47.46 | $1.0374 (2.305%, 84.2%/yr) | 5.470% | 199.8% | $47.97 (6.605%) | in range -235870..-231810, 2 ranges, HYPE 68.66 |
| Project X 0.3% ±10%, own rule | $47.59 | $2.4170 (5.371%, 196.2%/yr) | 5.747% | 209.9% | $48.09 (6.862%) | in range -234840..-232800, 5 ranges, HYPE 68.83 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.74 | $0.8360 (1.858%, 67.9%/yr) | -0.575% | -21.0% | $45.00 (0.000%) | LP fees $0.8624 + funding $0.0361 − hedge fees $0.0626 (85 trades); short 0.2853 vs LP 0.3107 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.96 | $1.8953 (4.212%, 153.9%/yr) | -0.096% | -3.5% | $45.00 (0.000%) | LP fees $1.9887 + funding $0.0423 − hedge fees $0.1356 (125 trades); short 0.2889 vs LP 0.3248 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0008 (0.002%, 0.1%/yr) | 0.002% | 0.1% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0526 (0.117%, 4.3%/yr) | 0.117% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0518 (0.115%, 4.2%/yr) | 0.115% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 7.16% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0516 (0.115%, 4.2%/yr) | 0.115% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 6.16% realised 24h, HyperLend 7.16% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
