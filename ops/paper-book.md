# Paper book, junior strategies

Marked 2026-12-01T22:45:37Z, 10.25 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.15 | $1.6412 (3.634%, 129.4%/yr) | 2.174% | 77.4% | $47.77 (5.770%) | in range -234850..-232840, 5 ranges, HYPE 67.39 |
| Nest ±20%, own rule | $46.91 | $0.8769 (1.949%, 69.4%/yr) | 4.234% | 150.8% | $47.60 (5.773%) | in range -235920..-231850, 2 ranges, HYPE 67.39 |
| Project X 0.05% ±10%, own rule | $46.63 | $2.0558 (4.569%, 162.7%/yr) | 3.621% | 129.0% | $47.45 (5.445%) | in range -234910..-232900, 5 ranges, HYPE 67.25 |
| Project X 0.05% ±20%, own rule | $46.89 | $1.0566 (2.348%, 83.6%/yr) | 4.198% | 149.5% | $47.45 (5.445%) | in range -235870..-231810, 2 ranges, HYPE 67.25 |
| Project X 0.3% ±10%, own rule | $46.99 | $2.4509 (5.446%, 194.0%/yr) | 4.414% | 157.2% | $47.56 (5.700%) | in range -234840..-232800, 5 ranges, HYPE 67.42 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.74 | $0.8516 (1.892%, 67.4%/yr) | -0.582% | -20.7% | $45.00 (0.000%) | LP fees $0.8772 + funding $0.0377 − hedge fees $0.0633 (86 trades); short 0.3085 vs LP 0.3370 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.96 | $1.9216 (4.270%, 152.1%/yr) | -0.081% | -2.9% | $45.00 (0.000%) | LP fees $2.0151 + funding $0.0440 − hedge fees $0.1374 (127 trades); short 0.3468 vs LP 0.3792 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0000 (0.000%, 0.0%/yr) | 0.000% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0549 (0.122%, 4.3%/yr) | 0.122% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0536 (0.119%, 4.2%/yr) | 0.119% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.92% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0536 (0.119%, 4.2%/yr) | 0.119% | 4.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 7.04% realised 24h, HyperLend 3.92% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
