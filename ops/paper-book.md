# Paper book, junior strategies

Marked 2026-12-05T09:10:32Z, 13.68 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.55 | $1.9752 (4.373%, 116.7%/yr) | -5.782% | -154.3% | $44.57 (-1.313%) | in range -236650..-234640, 9 ranges, HYPE 58.82 |
| Nest ±20%, own rule | $42.40 | $1.2744 (2.832%, 75.6%/yr) | -5.780% | -154.2% | $44.41 (-1.321%) | in range -237970..-233900, 3 ranges, HYPE 58.82 |
| Project X 0.05% ±10%, own rule | $42.28 | $3.6973 (8.216%, 219.2%/yr) | -6.051% | -161.4% | $44.38 (-1.380%) | in range -236510..-234500, 9 ranges, HYPE 58.97 |
| Project X 0.05% ±20%, own rule | $42.97 | $1.8856 (4.190%, 111.8%/yr) | -4.518% | -120.5% | $44.38 (-1.380%) | in range -237910..-233850, 3 ranges, HYPE 58.97 |
| Project X 0.3% ±10%, own rule | $42.40 | $4.7623 (10.583%, 282.4%/yr) | -5.770% | -154.0% | $44.48 (-1.160%) | in range -236520..-234480, 9 ranges, HYPE 59.12 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.63 | $1.5542 (3.454%, 92.1%/yr) | -0.814% | -21.7% | $45.00 (0.000%) | LP fees $1.5896 + funding $0.0594 − hedge fees $0.0948 (119 trades); short 0.2973 vs LP 0.3061 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.57 | $3.8321 (8.516%, 227.2%/yr) | -0.945% | -25.2% | $45.00 (0.000%) | LP fees $3.9850 + funding $0.0702 − hedge fees $0.2231 (183 trades); short 0.3221 vs LP 0.3371 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0185 (-0.041%, -1.1%/yr) | -0.041% | -1.1% | $45.00 (0.000%) | Hypercore reports 8.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0920 (0.204%, 5.5%/yr) | 0.204% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0730 (0.162%, 4.3%/yr) | 0.162% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 6.72% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0908 (0.202%, 5.4%/yr) | 0.202% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 6.80% realised 24h, HyperLend 6.72% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
