# Paper book, junior strategies

Marked 2026-12-07T05:10:45Z, 15.51 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.41 | $2.0774 (4.600%, 108.2%/yr) | -6.089% | -143.3% | $45.94 (1.725%) | in range -236040..-234020, 12 ranges, HYPE 62.49 |
| Nest ±20%, own rule | $43.58 | $1.4076 (3.128%, 73.6%/yr) | -3.164% | -74.4% | $45.77 (1.721%) | in range -237970..-233900, 3 ranges, HYPE 62.49 |
| Project X 0.05% ±10%, own rule | $42.73 | $4.4716 (9.937%, 233.8%/yr) | -5.035% | -118.5% | $45.81 (1.797%) | in range -236620..-234600, 11 ranges, HYPE 62.83 |
| Project X 0.05% ±20%, own rule | $44.50 | $2.3099 (5.133%, 120.8%/yr) | -1.121% | -26.4% | $45.81 (1.797%) | in range -237910..-233850, 3 ranges, HYPE 62.83 |
| Project X 0.3% ±10%, own rule | $44.47 | $5.8362 (12.969%, 305.1%/yr) | -1.177% | -27.7% | $45.81 (1.793%) | in range -236520..-234480, 9 ranges, HYPE 62.69 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.9219 (4.271%, 100.5%/yr) | -1.103% | -25.9% | $45.00 (0.000%) | LP fees $1.9655 + funding $0.0690 − hedge fees $0.1126 (143 trades); short 0.2164 vs LP 0.2154 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $4.7459 (10.546%, 248.1%/yr) | -1.173% | -27.6% | $45.00 (0.000%) | LP fees $4.9303 + funding $0.0802 − hedge fees $0.2646 (215 trades); short 0.1600 vs LP 0.1716 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0036 (-0.008%, -0.2%/yr) | -0.008% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1047 (0.233%, 5.5%/yr) | 0.233% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0867 (0.193%, 4.5%/yr) | 0.193% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1055 (0.234%, 5.5%/yr) | 0.234% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.99% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
