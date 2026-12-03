# Paper book, junior strategies

Marked 2026-12-03T22:05:28Z, 12.22 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.07 | $1.8947 (4.195%, 125.3%/yr) | -2.433% | -72.7% | $46.82 (3.668%) | in range -236260..-234240, 8 ranges, HYPE 64.85 |
| Nest ±20%, own rule | $43.76 | $1.1072 (2.461%, 73.5%/yr) | -2.766% | -82.6% | $46.65 (3.668%) | in range -237970..-233900, 3 ranges, HYPE 64.85 |
| Project X 0.05% ±10%, own rule | $44.40 | $2.8322 (6.294%, 188.0%/yr) | -1.344% | -40.2% | $46.79 (3.988%) | in range -235650..-233630, 8 ranges, HYPE 65.49 |
| Project X 0.05% ±20%, own rule | $44.19 | $1.4697 (3.266%, 97.6%/yr) | -1.804% | -53.9% | $46.79 (3.988%) | in range -237910..-233850, 3 ranges, HYPE 65.49 |
| Project X 0.3% ±10%, own rule | $44.21 | $3.5281 (7.840%, 234.2%/yr) | -1.765% | -52.7% | $46.90 (4.223%) | in range -235620..-233520, 8 ranges, HYPE 65.63 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.52 | $1.1870 (2.638%, 78.8%/yr) | -1.058% | -31.6% | $45.00 (0.000%) | LP fees $1.2211 + funding $0.0483 − hedge fees $0.0824 (101 trades); short 0.1527 vs LP 0.1496 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.31 | $2.7862 (6.192%, 185.0%/yr) | -1.543% | -46.1% | $45.00 (0.000%) | LP fees $2.9217 + funding $0.0542 − hedge fees $0.1896 (155 trades); short 0.2888 vs LP 0.2717 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0134 (0.030%, 0.9%/yr) | 0.030% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0800 (0.178%, 5.3%/yr) | 0.178% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0653 (0.145%, 4.3%/yr) | 0.145% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.46% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0788 (0.175%, 5.2%/yr) | 0.175% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 8.57% realised 24h, HyperLend 5.46% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
