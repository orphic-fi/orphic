# Paper book, junior strategies

Marked 2026-12-04T23:23:58Z, 13.27 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.62 | $1.9090 (4.227%, 116.2%/yr) | -3.429% | -94.3% | $45.60 (0.963%) | in range -236260..-234240, 8 ranges, HYPE 61.57 |
| Nest ±20%, own rule | $43.16 | $1.2178 (2.706%, 74.4%/yr) | -4.091% | -112.5% | $45.43 (0.958%) | in range -237970..-233900, 3 ranges, HYPE 61.57 |
| Project X 0.05% ±10%, own rule | $42.90 | $3.4082 (7.574%, 208.3%/yr) | -4.659% | -128.1% | $45.51 (1.141%) | in range -236510..-234500, 9 ranges, HYPE 62.03 |
| Project X 0.05% ±20%, own rule | $43.75 | $1.7549 (3.900%, 107.2%/yr) | -2.788% | -76.7% | $45.51 (1.141%) | in range -237910..-233850, 3 ranges, HYPE 62.03 |
| Project X 0.3% ±10%, own rule | $42.83 | $4.3607 (9.690%, 266.5%/yr) | -4.822% | -132.6% | $45.50 (1.121%) | in range -236520..-234480, 9 ranges, HYPE 61.88 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.57 | $1.4354 (3.190%, 87.7%/yr) | -0.952% | -26.2% | $45.00 (0.000%) | LP fees $1.4738 + funding $0.0536 − hedge fees $0.0919 (116 trades); short 0.2520 vs LP 0.2300 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.43 | $3.4821 (7.738%, 212.8%/yr) | -1.274% | -35.0% | $45.00 (0.000%) | LP fees $3.6314 + funding $0.0639 − hedge fees $0.2133 (174 trades); short 0.2420 vs LP 0.1990 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.96 | $-0.0397 (-0.088%, -2.4%/yr) | -0.088% | -2.4% | $45.00 (0.000%) | Hypercore reports 9.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0875 (0.194%, 5.3%/yr) | 0.194% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0705 (0.157%, 4.3%/yr) | 0.157% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0862 (0.192%, 5.3%/yr) | 0.192% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.74% realised 24h, HyperLend 3.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
