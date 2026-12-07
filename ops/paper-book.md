# Paper book, junior strategies

Marked 2026-12-07T03:08:34Z, 15.43 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.21 | $2.0765 (4.598%, 108.8%/yr) | -6.534% | -154.6% | $45.73 (1.250%) | in range -236040..-234020, 12 ranges, HYPE 61.92 |
| Nest ±20%, own rule | $43.43 | $1.4045 (3.121%, 73.8%/yr) | -3.480% | -82.3% | $45.56 (1.246%) | in range -237970..-233900, 3 ranges, HYPE 61.92 |
| Project X 0.05% ±10%, own rule | $42.57 | $4.4336 (9.853%, 233.1%/yr) | -5.401% | -127.8% | $45.51 (1.137%) | in range -236620..-234600, 11 ranges, HYPE 62.03 |
| Project X 0.05% ±20%, own rule | $44.27 | $2.2854 (5.079%, 120.1%/yr) | -1.611% | -38.1% | $45.51 (1.137%) | in range -237910..-233850, 3 ranges, HYPE 62.03 |
| Project X 0.3% ±10%, own rule | $44.33 | $5.8001 (12.889%, 304.9%/yr) | -1.478% | -35.0% | $45.62 (1.371%) | in range -236520..-234480, 9 ranges, HYPE 62.18 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.9013 (4.225%, 100.0%/yr) | -1.096% | -25.9% | $45.00 (0.000%) | LP fees $1.9438 + funding $0.0690 − hedge fees $0.1115 (141 trades); short 0.2298 vs LP 0.2340 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.7166 (10.481%, 248.0%/yr) | -1.117% | -26.4% | $45.00 (0.000%) | LP fees $4.8985 + funding $0.0803 − hedge fees $0.2622 (213 trades); short 0.1946 vs LP 0.1952 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0041 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1041 (0.231%, 5.5%/yr) | 0.231% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0863 (0.192%, 4.5%/yr) | 0.192% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1049 (0.233%, 5.5%/yr) | 0.233% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.99% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
