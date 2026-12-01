# Paper book, junior strategies

Marked 2026-12-01T21:14:30Z, 10.18 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.50 | $1.6301 (3.609%, 129.4%/yr) | 2.963% | 106.2% | $48.07 (6.426%) | in range -234850..-232840, 5 ranges, HYPE 68.18 |
| Nest ±20%, own rule | $47.23 | $0.8711 (1.936%, 69.4%/yr) | 4.957% | 177.7% | $47.89 (6.430%) | in range -235920..-231850, 2 ranges, HYPE 68.18 |
| Project X 0.05% ±10%, own rule | $47.04 | $2.0479 (4.551%, 163.1%/yr) | 4.536% | 162.6% | $47.80 (6.223%) | in range -234910..-232900, 5 ranges, HYPE 68.20 |
| Project X 0.05% ±20%, own rule | $47.29 | $1.0526 (2.339%, 83.8%/yr) | 5.083% | 182.2% | $47.80 (6.223%) | in range -235870..-231810, 2 ranges, HYPE 68.20 |
| Project X 0.3% ±10%, own rule | $47.36 | $2.4438 (5.431%, 194.7%/yr) | 5.237% | 187.7% | $47.87 (6.370%) | in range -234840..-232800, 5 ranges, HYPE 68.23 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8483 (1.885%, 67.6%/yr) | -0.548% | -19.7% | $45.00 (0.000%) | LP fees $0.8741 + funding $0.0375 − hedge fees $0.0633 (86 trades); short 0.3085 vs LP 0.3193 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.97 | $1.9158 (4.257%, 152.6%/yr) | -0.066% | -2.4% | $45.00 (0.000%) | LP fees $2.0096 + funding $0.0437 − hedge fees $0.1374 (127 trades); short 0.3468 vs LP 0.3477 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0001 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0542 (0.121%, 4.3%/yr) | 0.121% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0533 (0.118%, 4.2%/yr) | 0.118% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 6.47% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0530 (0.118%, 4.2%/yr) | 0.118% | 4.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.77% realised 24h, HyperLend 6.47% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
