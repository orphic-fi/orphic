# Paper book, junior strategies

Marked 2026-12-07T16:14:15Z, 15.97 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.22 | $2.0818 (4.609%, 105.3%/yr) | -8.730% | -199.5% | $44.82 (-0.761%) | in range -236040..-234020, 12 ranges, HYPE 59.49 |
| Nest ±20%, own rule | $42.76 | $1.4225 (3.161%, 72.2%/yr) | -4.968% | -113.5% | $44.65 (-0.768%) | in range -237970..-233900, 3 ranges, HYPE 59.49 |
| Project X 0.05% ±10%, own rule | $42.04 | $4.6017 (10.226%, 233.7%/yr) | -6.571% | -150.2% | $44.50 (-1.117%) | in range -236620..-234600, 11 ranges, HYPE 59.29 |
| Project X 0.05% ±20%, own rule | $43.54 | $2.3504 (5.223%, 119.3%/yr) | -3.247% | -74.2% | $44.50 (-1.117%) | in range -237910..-233850, 3 ranges, HYPE 59.29 |
| Project X 0.3% ±10%, own rule | $43.70 | $5.9345 (13.188%, 301.3%/yr) | -2.896% | -66.2% | $44.60 (-0.887%) | in range -236520..-234480, 9 ranges, HYPE 59.45 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.48 | $1.9539 (4.342%, 99.2%/yr) | -1.158% | -26.5% | $45.00 (0.000%) | LP fees $2.0013 + funding $0.0693 − hedge fees $0.1167 (150 trades); short 0.2940 vs LP 0.3015 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.43 | $4.8239 (10.720%, 244.9%/yr) | -1.268% | -29.0% | $45.00 (0.000%) | LP fees $5.0169 + funding $0.0806 − hedge fees $0.2736 (225 trades); short 0.3200 vs LP 0.3292 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0036 (-0.008%, -0.2%/yr) | -0.008% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1076 (0.239%, 5.5%/yr) | 0.239% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0892 (0.198%, 4.5%/yr) | 0.198% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.49% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1086 (0.241%, 5.5%/yr) | 0.241% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 7.49% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
