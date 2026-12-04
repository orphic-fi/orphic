# Paper book, junior strategies

Marked 2026-12-04T21:23:50Z, 13.19 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.78 | $1.9045 (4.217%, 116.7%/yr) | -3.070% | -85.0% | $45.92 (1.675%) | in range -236260..-234240, 8 ranges, HYPE 62.43 |
| Nest ±20%, own rule | $43.34 | $1.1827 (2.628%, 72.7%/yr) | -3.695% | -102.3% | $45.75 (1.671%) | in range -237970..-233900, 3 ranges, HYPE 62.43 |
| Project X 0.05% ±10%, own rule | $43.73 | $3.2808 (7.291%, 201.8%/yr) | -2.815% | -77.9% | $45.72 (1.609%) | in range -235650..-233630, 8 ranges, HYPE 62.60 |
| Project X 0.05% ±20%, own rule | $43.82 | $1.6868 (3.748%, 103.7%/yr) | -2.626% | -72.7% | $45.72 (1.609%) | in range -237910..-233850, 3 ranges, HYPE 62.60 |
| Project X 0.3% ±10%, own rule | $43.63 | $4.0915 (9.092%, 251.6%/yr) | -3.046% | -84.3% | $45.82 (1.821%) | in range -235620..-233520, 8 ranges, HYPE 62.72 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.3763 (3.058%, 84.6%/yr) | -1.013% | -28.0% | $45.00 (0.000%) | LP fees $1.4135 + funding $0.0533 − hedge fees $0.0905 (114 trades); short 0.2000 vs LP 0.2162 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.42 | $3.2527 (7.228%, 200.0%/yr) | -1.299% | -35.9% | $45.00 (0.000%) | LP fees $3.3960 + funding $0.0634 − hedge fees $0.2068 (171 trades); short 0.3709 vs LP 0.3973 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0191 (0.042%, 1.2%/yr) | 0.042% | 1.2% | $45.00 (0.000%) | Hypercore reports 12.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0869 (0.193%, 5.3%/yr) | 0.193% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0701 (0.156%, 4.3%/yr) | 0.156% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.14% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0857 (0.190%, 5.3%/yr) | 0.190% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.78% realised 24h, HyperLend 4.14% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
