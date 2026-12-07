# Paper book, junior strategies

Marked 2026-12-07T12:09:46Z, 15.80 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.70 | $2.0793 (4.604%, 106.3%/yr) | -7.662% | -176.9% | $45.22 (0.134%) | in range -236040..-234020, 12 ranges, HYPE 60.57 |
| Nest ±20%, own rule | $43.08 | $1.4141 (3.142%, 72.6%/yr) | -4.262% | -98.4% | $45.06 (0.128%) | in range -237970..-233900, 3 ranges, HYPE 60.57 |
| Project X 0.05% ±10%, own rule | $42.36 | $4.5234 (10.052%, 232.1%/yr) | -5.862% | -135.4% | $45.00 (0.005%) | in range -236620..-234600, 11 ranges, HYPE 60.65 |
| Project X 0.05% ±20%, own rule | $43.93 | $2.3207 (5.157%, 119.1%/yr) | -2.370% | -54.7% | $45.00 (0.005%) | in range -237910..-233850, 3 ranges, HYPE 60.65 |
| Project X 0.3% ±10%, own rule | $44.04 | $5.8685 (13.041%, 301.2%/yr) | -2.137% | -49.3% | $45.07 (0.155%) | in range -236520..-234480, 9 ranges, HYPE 60.71 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.9291 (4.287%, 99.0%/yr) | -1.104% | -25.5% | $45.00 (0.000%) | LP fees $1.9751 + funding $0.0684 − hedge fees $0.1143 (147 trades); short 0.2547 vs LP 0.2673 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.46 | $4.7693 (10.599%, 244.8%/yr) | -1.190% | -27.5% | $45.00 (0.000%) | LP fees $4.9587 + funding $0.0797 − hedge fees $0.2691 (221 trades); short 0.2420 vs LP 0.2662 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0037 (-0.008%, -0.2%/yr) | -0.008% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1066 (0.237%, 5.5%/yr) | 0.237% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0880 (0.196%, 4.5%/yr) | 0.196% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1074 (0.239%, 5.5%/yr) | 0.239% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.03% realised 24h, HyperLend 3.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
