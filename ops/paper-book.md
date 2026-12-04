# Paper book, junior strategies

Marked 2026-12-04T08:25:12Z, 12.65 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.52 | $1.8985 (4.204%, 121.3%/yr) | -3.635% | -104.9% | $45.70 (1.184%) | in range -236260..-234240, 8 ranges, HYPE 61.84 |
| Nest ±20%, own rule | $43.15 | $1.1367 (2.526%, 72.9%/yr) | -4.120% | -118.9% | $45.53 (1.180%) | in range -237970..-233900, 3 ranges, HYPE 61.84 |
| Project X 0.05% ±10%, own rule | $43.32 | $2.9818 (6.626%, 191.2%/yr) | -3.736% | -107.8% | $45.63 (1.405%) | in range -235650..-233630, 8 ranges, HYPE 62.35 |
| Project X 0.05% ±20%, own rule | $43.61 | $1.5395 (3.421%, 98.7%/yr) | -3.087% | -89.1% | $45.63 (1.405%) | in range -237910..-233850, 3 ranges, HYPE 62.35 |
| Project X 0.3% ±10%, own rule | $43.05 | $3.7260 (8.280%, 238.9%/yr) | -4.335% | -125.1% | $45.65 (1.450%) | in range -235620..-233520, 8 ranges, HYPE 62.28 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.2472 (2.772%, 80.0%/yr) | -1.119% | -32.3% | $45.00 (0.000%) | LP fees $1.2830 + funding $0.0503 − hedge fees $0.0861 (108 trades); short 0.1840 vs LP 0.2209 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.26 | $2.9488 (6.553%, 189.1%/yr) | -1.636% | -47.2% | $45.00 (0.000%) | LP fees $3.0883 + funding $0.0580 − hedge fees $0.1975 (163 trades); short 0.3357 vs LP 0.4144 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0142 (0.032%, 0.9%/yr) | 0.032% | 0.9% | $45.00 (0.000%) | Hypercore reports 11.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0834 (0.185%, 5.3%/yr) | 0.185% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0675 (0.150%, 4.3%/yr) | 0.150% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0821 (0.183%, 5.3%/yr) | 0.183% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.09% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
