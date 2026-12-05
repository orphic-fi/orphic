# Paper book, junior strategies

Marked 2026-12-05T16:48:02Z, 14.00 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.79 | $2.0498 (4.538%, 118.3%/yr) | -7.471% | -194.8% | $43.94 (-2.707%) | in range -237250..-235240, 10 ranges, HYPE 57.13 |
| Nest ±20%, own rule | $41.85 | $1.3341 (2.965%, 77.3%/yr) | -6.997% | -182.4% | $43.78 (-2.718%) | in range -237970..-233900, 3 ranges, HYPE 57.13 |
| Project X 0.05% ±10%, own rule | $41.07 | $3.9882 (8.863%, 231.1%/yr) | -8.733% | -227.7% | $43.77 (-2.722%) | in range -237380..-235360, 10 ranges, HYPE 57.35 |
| Project X 0.05% ±20%, own rule | $42.52 | $2.0296 (4.510%, 117.6%/yr) | -5.515% | -143.8% | $43.77 (-2.722%) | in range -237910..-233850, 3 ranges, HYPE 57.35 |
| Project X 0.3% ±10%, own rule | $42.06 | $5.2033 (11.563%, 301.5%/yr) | -6.541% | -170.6% | $43.80 (-2.670%) | in range -236520..-234480, 9 ranges, HYPE 57.29 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.63 | $1.6793 (3.732%, 97.3%/yr) | -0.829% | -21.6% | $45.00 (0.000%) | LP fees $1.7172 + funding $0.0611 − hedge fees $0.0990 (123 trades); short 0.3569 vs LP 0.3497 HYPE; lowest margin 30% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.67 | $4.2131 (9.362%, 244.1%/yr) | -0.742% | -19.4% | $45.00 (0.000%) | LP fees $4.3732 + funding $0.0724 − hedge fees $0.2325 (188 trades); short 0.4738 vs LP 0.4354 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0090 (-0.020%, -0.5%/yr) | -0.020% | -0.5% | $45.00 (0.000%) | Hypercore reports 9.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0951 (0.211%, 5.5%/yr) | 0.211% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0765 (0.170%, 4.4%/yr) | 0.170% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 8.08% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0943 (0.210%, 5.5%/yr) | 0.210% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.51% realised 24h, HyperLend 8.08% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
