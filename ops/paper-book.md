# Paper book, junior strategies

Marked 2026-12-05T05:24:12Z, 13.52 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.89 | $1.9612 (4.342%, 117.2%/yr) | -5.029% | -135.7% | $45.06 (-0.234%) | in range -236650..-234640, 9 ranges, HYPE 60.12 |
| Nest ±20%, own rule | $42.80 | $1.2665 (2.814%, 76.0%/yr) | -4.879% | -131.7% | $44.89 (-0.241%) | in range -237970..-233900, 3 ranges, HYPE 60.12 |
| Project X 0.05% ±10%, own rule | $42.75 | $3.6489 (8.109%, 218.9%/yr) | -5.001% | -135.0% | $44.94 (-0.128%) | in range -236510..-234500, 9 ranges, HYPE 60.49 |
| Project X 0.05% ±20%, own rule | $43.43 | $1.8674 (4.150%, 112.0%/yr) | -3.483% | -94.0% | $44.94 (-0.128%) | in range -237910..-233850, 3 ranges, HYPE 60.49 |
| Project X 0.3% ±10%, own rule | $42.78 | $4.7076 (10.461%, 282.4%/yr) | -4.934% | -133.2% | $44.95 (-0.117%) | in range -236520..-234480, 9 ranges, HYPE 60.38 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.59 | $1.5372 (3.416%, 92.2%/yr) | -0.902% | -24.4% | $45.00 (0.000%) | LP fees $1.5735 + funding $0.0585 − hedge fees $0.0948 (119 trades); short 0.2973 vs LP 0.2679 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.54 | $3.7853 (8.412%, 227.0%/yr) | -1.030% | -27.8% | $45.00 (0.000%) | LP fees $3.9368 + funding $0.0693 − hedge fees $0.2208 (179 trades); short 0.3042 vs LP 0.2738 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0201 (-0.045%, -1.2%/yr) | -0.045% | -1.2% | $45.00 (0.000%) | Hypercore reports 8.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0906 (0.201%, 5.4%/yr) | 0.201% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0719 (0.160%, 4.3%/yr) | 0.160% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0893 (0.198%, 5.4%/yr) | 0.198% | 5.4% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.70% realised 24h, HyperLend 4.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
