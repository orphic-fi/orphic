# Paper book, junior strategies

Marked 2026-12-04T06:09:18Z, 12.55 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.41 | $1.8973 (4.201%, 122.1%/yr) | -3.876% | -112.7% | $45.59 (0.934%) | in range -236260..-234240, 8 ranges, HYPE 61.54 |
| Nest ±20%, own rule | $43.06 | $1.1267 (2.504%, 72.8%/yr) | -4.313% | -125.4% | $45.42 (0.930%) | in range -237970..-233900, 3 ranges, HYPE 61.54 |
| Project X 0.05% ±10%, own rule | $43.11 | $2.9293 (6.510%, 189.3%/yr) | -4.203% | -122.2% | $45.51 (1.135%) | in range -235650..-233630, 8 ranges, HYPE 62.03 |
| Project X 0.05% ±20%, own rule | $43.50 | $1.5133 (3.363%, 97.8%/yr) | -3.328% | -96.8% | $45.51 (1.135%) | in range -237910..-233850, 3 ranges, HYPE 62.03 |
| Project X 0.3% ±10%, own rule | $42.77 | $3.6365 (8.081%, 234.9%/yr) | -4.952% | -144.0% | $45.51 (1.138%) | in range -235620..-233520, 8 ranges, HYPE 61.90 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.2241 (2.720%, 79.1%/yr) | -1.038% | -30.2% | $45.00 (0.000%) | LP fees $1.2598 + funding $0.0494 − hedge fees $0.0851 (107 trades); short 0.2212 vs LP 0.2284 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.32 | $2.8744 (6.388%, 185.7%/yr) | -1.501% | -43.6% | $45.00 (0.000%) | LP fees $3.0130 + funding $0.0562 − hedge fees $0.1948 (161 trades); short 0.4293 vs LP 0.4304 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0132 (0.029%, 0.9%/yr) | 0.029% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0826 (0.184%, 5.3%/yr) | 0.184% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0670 (0.149%, 4.3%/yr) | 0.149% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0813 (0.181%, 5.3%/yr) | 0.181% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.63% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
