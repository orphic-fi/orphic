# Paper book, junior strategies

Marked 2026-12-01T19:27:36Z, 10.11 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.82 | $1.6204 (3.588%, 129.5%/yr) | 3.661% | 132.2% | $48.35 (7.057%) | in range -234850..-232840, 5 ranges, HYPE 68.95 |
| Nest ±20%, own rule | $47.53 | $0.8659 (1.924%, 69.5%/yr) | 5.621% | 203.0% | $48.18 (7.062%) | in range -235920..-231850, 2 ranges, HYPE 68.95 |
| Project X 0.05% ±10%, own rule | $47.36 | $2.0372 (4.527%, 163.5%/yr) | 5.238% | 189.1% | $48.10 (6.895%) | in range -234910..-232900, 5 ranges, HYPE 69.01 |
| Project X 0.05% ±20%, own rule | $47.61 | $1.0472 (2.327%, 84.0%/yr) | 5.804% | 209.6% | $48.10 (6.895%) | in range -235870..-231810, 2 ranges, HYPE 69.01 |
| Project X 0.3% ±10%, own rule | $47.75 | $2.4337 (5.408%, 195.3%/yr) | 6.108% | 220.5% | $48.22 (7.158%) | in range -234840..-232800, 5 ranges, HYPE 69.18 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8436 (1.875%, 67.7%/yr) | -0.553% | -20.0% | $45.00 (0.000%) | LP fees $0.8699 + funding $0.0369 − hedge fees $0.0633 (86 trades); short 0.3085 vs LP 0.3044 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.96 | $1.9079 (4.240%, 153.1%/yr) | -0.084% | -3.0% | $45.00 (0.000%) | LP fees $2.0016 + funding $0.0431 − hedge fees $0.1369 (126 trades); short 0.3281 vs LP 0.3114 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0003 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0538 (0.120%, 4.3%/yr) | 0.120% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0526 (0.117%, 4.2%/yr) | 0.117% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 6.64% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0526 (0.117%, 4.2%/yr) | 0.117% | 4.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.70% realised 24h, HyperLend 6.64% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
