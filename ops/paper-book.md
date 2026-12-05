# Paper book, junior strategies

Marked 2026-12-05T16:33:50Z, 13.99 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.62 | $2.0495 (4.538%, 118.4%/yr) | -7.841% | -204.6% | $43.72 (-3.202%) | in range -237250..-235240, 10 ranges, HYPE 56.53 |
| Nest ±20%, own rule | $41.61 | $1.3327 (2.961%, 77.3%/yr) | -7.524% | -196.3% | $43.55 (-3.213%) | in range -237970..-233900, 3 ranges, HYPE 56.53 |
| Project X 0.05% ±10%, own rule | $40.91 | $3.9798 (8.844%, 230.8%/yr) | -9.096% | -237.4% | $43.51 (-3.310%) | in range -237380..-235360, 10 ranges, HYPE 56.63 |
| Project X 0.05% ±20%, own rule | $42.23 | $2.0211 (4.491%, 117.2%/yr) | -6.166% | -160.9% | $43.51 (-3.310%) | in range -237910..-233850, 3 ranges, HYPE 56.63 |
| Project X 0.3% ±10%, own rule | $41.78 | $5.1862 (11.525%, 300.7%/yr) | -7.163% | -186.9% | $43.60 (-3.103%) | in range -236520..-234480, 9 ranges, HYPE 56.76 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.62 | $1.6717 (3.715%, 96.9%/yr) | -0.840% | -21.9% | $45.00 (0.000%) | LP fees $1.7096 + funding $0.0611 − hedge fees $0.0990 (123 trades); short 0.3569 vs LP 0.3688 HYPE; lowest margin 30% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.67 | $4.1980 (9.329%, 243.4%/yr) | -0.738% | -19.3% | $45.00 (0.000%) | LP fees $4.3581 + funding $0.0724 − hedge fees $0.2325 (188 trades); short 0.4738 vs LP 0.4634 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0101 (-0.023%, -0.6%/yr) | -0.023% | -0.6% | $45.00 (0.000%) | Hypercore reports 9.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0950 (0.211%, 5.5%/yr) | 0.211% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0764 (0.170%, 4.4%/yr) | 0.170% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 8.12% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0942 (0.209%, 5.5%/yr) | 0.209% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.48% realised 24h, HyperLend 8.12% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
