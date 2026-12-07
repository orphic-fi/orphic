# Paper book, junior strategies

Marked 2026-12-07T03:23:03Z, 15.44 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.19 | $2.0765 (4.598%, 108.7%/yr) | -6.583% | -155.6% | $45.70 (1.197%) | in range -236040..-234020, 12 ranges, HYPE 61.86 |
| Nest ±20%, own rule | $43.42 | $1.4048 (3.122%, 73.8%/yr) | -3.515% | -83.1% | $45.54 (1.193%) | in range -237970..-233900, 3 ranges, HYPE 61.86 |
| Project X 0.05% ±10%, own rule | $42.57 | $4.4357 (9.857%, 233.0%/yr) | -5.401% | -127.7% | $45.51 (1.128%) | in range -236620..-234600, 11 ranges, HYPE 62.02 |
| Project X 0.05% ±20%, own rule | $44.27 | $2.2864 (5.081%, 120.1%/yr) | -1.616% | -38.2% | $45.51 (1.128%) | in range -237910..-233850, 3 ranges, HYPE 62.02 |
| Project X 0.3% ±10%, own rule | $44.29 | $5.8012 (12.892%, 304.8%/yr) | -1.576% | -37.3% | $45.54 (1.197%) | in range -236520..-234480, 9 ranges, HYPE 61.97 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.9021 (4.227%, 99.9%/yr) | -1.094% | -25.9% | $45.00 (0.000%) | LP fees $1.9446 + funding $0.0690 − hedge fees $0.1115 (141 trades); short 0.2298 vs LP 0.2343 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.7176 (10.484%, 247.8%/yr) | -1.112% | -26.3% | $45.00 (0.000%) | LP fees $4.8995 + funding $0.0803 − hedge fees $0.2622 (213 trades); short 0.1946 vs LP 0.2052 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0040 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1042 (0.232%, 5.5%/yr) | 0.232% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0864 (0.192%, 4.5%/yr) | 0.192% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1050 (0.233%, 5.5%/yr) | 0.233% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.99% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
