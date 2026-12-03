# Paper book, junior strategies

Marked 2026-12-03T12:35:38Z, 11.82 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.47 | $1.8862 (4.176%, 128.9%/yr) | -8.177% | -252.4% | $44.03 (-2.519%) | in range -236260..-234240, 8 ranges, HYPE 57.36 |
| Nest ±20%, own rule | $41.65 | $1.0411 (2.314%, 71.4%/yr) | -7.454% | -230.1% | $43.86 (-2.529%) | in range -237970..-233900, 3 ranges, HYPE 57.36 |
| Project X 0.05% ±10%, own rule | $42.33 | $2.5011 (5.558%, 171.6%/yr) | -5.939% | -183.3% | $43.95 (-2.328%) | in range -236630..-234620, 7 ranges, HYPE 57.83 |
| Project X 0.05% ±20%, own rule | $41.94 | $1.2695 (2.821%, 87.1%/yr) | -6.798% | -209.9% | $43.95 (-2.328%) | in range -237910..-233850, 3 ranges, HYPE 57.83 |
| Project X 0.3% ±10%, own rule | $42.45 | $3.0490 (6.775%, 209.2%/yr) | -5.673% | -175.1% | $44.05 (-2.102%) | in range -236820..-234780, 7 ranges, HYPE 57.98 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.74 | $1.0204 (2.267%, 70.0%/yr) | -0.575% | -17.7% | $45.00 (0.000%) | LP fees $1.0439 + funding $0.0494 − hedge fees $0.0729 (93 trades); short 0.3199 vs LP 0.3313 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.65 | $2.3990 (5.331%, 164.6%/yr) | -0.777% | -24.0% | $45.00 (0.000%) | LP fees $2.5099 + funding $0.0549 − hedge fees $0.1658 (147 trades); short 0.2618 vs LP 0.3173 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0064 (0.014%, 0.4%/yr) | 0.014% | 0.4% | $45.00 (0.000%) | Hypercore reports 11.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0776 (0.173%, 5.3%/yr) | 0.173% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0633 (0.141%, 4.3%/yr) | 0.141% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.80% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0764 (0.170%, 5.2%/yr) | 0.170% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.80% realised 24h, HyperLend 3.80% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
