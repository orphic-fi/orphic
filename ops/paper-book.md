# Paper book, junior strategies

Marked 2026-12-07T06:57:18Z, 15.59 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.36 | $2.0781 (4.601%, 107.7%/yr) | -6.216% | -145.5% | $45.87 (1.568%) | in range -236040..-234020, 12 ranges, HYPE 62.31 |
| Nest ±20%, own rule | $43.53 | $1.4100 (3.133%, 73.4%/yr) | -3.259% | -76.3% | $45.70 (1.564%) | in range -237970..-233900, 3 ranges, HYPE 62.31 |
| Project X 0.05% ±10%, own rule | $42.71 | $4.4911 (9.980%, 233.7%/yr) | -5.099% | -119.4% | $45.69 (1.525%) | in range -236620..-234600, 11 ranges, HYPE 62.50 |
| Project X 0.05% ±20%, own rule | $44.42 | $2.3174 (5.150%, 120.6%/yr) | -1.280% | -30.0% | $45.69 (1.525%) | in range -237910..-233850, 3 ranges, HYPE 62.50 |
| Project X 0.3% ±10%, own rule | $44.47 | $5.8574 (13.016%, 304.8%/yr) | -1.171% | -27.4% | $45.77 (1.709%) | in range -236520..-234480, 9 ranges, HYPE 62.59 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.9282 (4.285%, 100.3%/yr) | -1.095% | -25.6% | $45.00 (0.000%) | LP fees $1.9721 + funding $0.0690 − hedge fees $0.1130 (144 trades); short 0.2306 vs LP 0.2232 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $4.7635 (10.586%, 247.9%/yr) | -1.178% | -27.6% | $45.00 (0.000%) | LP fees $4.9490 + funding $0.0803 − hedge fees $0.2657 (216 trades); short 0.1996 vs LP 0.1765 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0040 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1052 (0.234%, 5.5%/yr) | 0.234% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0870 (0.193%, 4.5%/yr) | 0.193% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1060 (0.236%, 5.5%/yr) | 0.236% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.03% realised 24h, HyperLend 3.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
