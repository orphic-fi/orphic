# Paper book, junior strategies

Marked 2026-12-07T09:21:59Z, 15.69 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.33 | $2.0788 (4.603%, 107.1%/yr) | -6.284% | -146.2% | $45.83 (1.480%) | in range -236040..-234020, 12 ranges, HYPE 62.20 |
| Nest ±20%, own rule | $43.51 | $1.4125 (3.139%, 73.0%/yr) | -3.310% | -77.0% | $45.66 (1.476%) | in range -237970..-233900, 3 ranges, HYPE 62.20 |
| Project X 0.05% ±10%, own rule | $42.71 | $4.5098 (10.022%, 233.2%/yr) | -5.084% | -118.3% | $45.66 (1.463%) | in range -236620..-234600, 11 ranges, HYPE 62.42 |
| Project X 0.05% ±20%, own rule | $44.41 | $2.3262 (5.169%, 120.3%/yr) | -1.301% | -30.3% | $45.66 (1.463%) | in range -237910..-233850, 3 ranges, HYPE 62.42 |
| Project X 0.3% ±10%, own rule | $44.46 | $5.8701 (13.045%, 303.5%/yr) | -1.206% | -28.1% | $45.71 (1.586%) | in range -236520..-234480, 9 ranges, HYPE 62.44 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.9358 (4.302%, 100.1%/yr) | -1.082% | -25.2% | $45.00 (0.000%) | LP fees $1.9799 + funding $0.0692 − hedge fees $0.1133 (145 trades); short 0.2190 vs LP 0.2250 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.48 | $4.7733 (10.607%, 246.8%/yr) | -1.166% | -27.1% | $45.00 (0.000%) | LP fees $4.9602 + funding $0.0804 − hedge fees $0.2673 (219 trades); short 0.1769 vs LP 0.1835 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0041 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1058 (0.235%, 5.5%/yr) | 0.235% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0875 (0.194%, 4.5%/yr) | 0.194% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1066 (0.237%, 5.5%/yr) | 0.237% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.03% realised 24h, HyperLend 3.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
