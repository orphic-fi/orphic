# Paper book, junior strategies

Marked 2026-12-05T01:24:00Z, 13.36 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.67 | $1.9113 (4.232%, 115.6%/yr) | -5.522% | -150.9% | $44.62 (-1.207%) | in range -236260..-234240, 8 ranges, HYPE 58.95 |
| Nest ±20%, own rule | $42.40 | $1.2351 (2.745%, 75.0%/yr) | -5.773% | -157.8% | $44.45 (-1.215%) | in range -237970..-233900, 3 ranges, HYPE 58.95 |
| Project X 0.05% ±10%, own rule | $42.17 | $3.5092 (7.798%, 213.1%/yr) | -6.290% | -171.9% | $44.46 (-1.205%) | in range -236510..-234500, 9 ranges, HYPE 59.19 |
| Project X 0.05% ±20%, own rule | $42.95 | $1.7940 (3.987%, 108.9%/yr) | -4.563% | -124.7% | $44.46 (-1.205%) | in range -237910..-233850, 3 ranges, HYPE 59.19 |
| Project X 0.3% ±10%, own rule | $42.22 | $4.5021 (10.005%, 273.4%/yr) | -6.167% | -168.5% | $44.56 (-0.978%) | in range -236520..-234480, 9 ranges, HYPE 59.34 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.59 | $1.4702 (3.267%, 89.3%/yr) | -0.900% | -24.6% | $45.00 (0.000%) | LP fees $1.5084 + funding $0.0548 − hedge fees $0.0930 (117 trades); short 0.2914 vs LP 0.3000 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.48 | $3.6046 (8.010%, 218.9%/yr) | -1.156% | -31.6% | $45.00 (0.000%) | LP fees $3.7559 + funding $0.0650 − hedge fees $0.2164 (176 trades); short 0.3138 vs LP 0.3240 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0224 (-0.050%, -1.4%/yr) | -0.050% | -1.4% | $45.00 (0.000%) | Hypercore reports 8.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0887 (0.197%, 5.4%/yr) | 0.197% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0709 (0.158%, 4.3%/yr) | 0.158% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.56% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0874 (0.194%, 5.3%/yr) | 0.194% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.29% realised 24h, HyperLend 4.56% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
