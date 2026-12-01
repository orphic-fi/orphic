# Paper book, junior strategies

Marked 2026-12-01T18:26:02Z, 10.07 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.72 | $1.6046 (3.553%, 128.8%/yr) | 3.434% | 124.5% | $48.27 (6.885%) | in range -234850..-232840, 5 ranges, HYPE 68.74 |
| Nest ±20%, own rule | $47.44 | $0.8576 (1.906%, 69.1%/yr) | 5.421% | 196.6% | $48.10 (6.890%) | in range -235920..-231850, 2 ranges, HYPE 68.74 |
| Project X 0.05% ±10%, own rule | $47.23 | $2.0299 (4.511%, 163.6%/yr) | 4.964% | 180.0% | $47.99 (6.649%) | in range -234910..-232900, 5 ranges, HYPE 68.71 |
| Project X 0.05% ±20%, own rule | $47.49 | $1.0437 (2.319%, 84.1%/yr) | 5.532% | 200.6% | $47.99 (6.649%) | in range -235870..-231810, 2 ranges, HYPE 68.71 |
| Project X 0.3% ±10%, own rule | $47.59 | $2.4262 (5.392%, 195.5%/yr) | 5.759% | 208.8% | $48.08 (6.854%) | in range -234840..-232800, 5 ranges, HYPE 68.82 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8406 (1.868%, 67.7%/yr) | -0.559% | -20.3% | $45.00 (0.000%) | LP fees $0.8672 + funding $0.0367 − hedge fees $0.0633 (86 trades); short 0.3085 vs LP 0.3098 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.96 | $1.9018 (4.226%, 153.2%/yr) | -0.089% | -3.2% | $45.00 (0.000%) | LP fees $1.9958 + funding $0.0428 − hedge fees $0.1369 (126 trades); short 0.3281 vs LP 0.3252 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0001 (0.000%, 0.0%/yr) | 0.000% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0535 (0.119%, 4.3%/yr) | 0.119% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0523 (0.116%, 4.2%/yr) | 0.116% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.82% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0523 (0.116%, 4.2%/yr) | 0.116% | 4.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.63% realised 24h, HyperLend 5.82% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
