# Paper book, junior strategies

Marked 2026-12-05T08:25:38Z, 13.65 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.68 | $1.9731 (4.369%, 116.8%/yr) | -5.492% | -146.9% | $44.74 (-0.942%) | in range -236650..-234640, 9 ranges, HYPE 59.27 |
| Nest ±20%, own rule | $42.55 | $1.2733 (2.829%, 75.7%/yr) | -5.454% | -145.9% | $44.57 (-0.949%) | in range -237970..-233900, 3 ranges, HYPE 59.27 |
| Project X 0.05% ±10%, own rule | $42.46 | $3.6882 (8.196%, 219.2%/yr) | -5.650% | -151.1% | $44.57 (-0.959%) | in range -236510..-234500, 9 ranges, HYPE 59.48 |
| Project X 0.05% ±20%, own rule | $43.13 | $1.8830 (4.184%, 111.9%/yr) | -4.146% | -110.9% | $44.57 (-0.959%) | in range -237910..-233850, 3 ranges, HYPE 59.48 |
| Project X 0.3% ±10%, own rule | $42.58 | $4.7577 (10.573%, 282.7%/yr) | -5.382% | -143.9% | $44.66 (-0.752%) | in range -236520..-234480, 9 ranges, HYPE 59.61 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.63 | $1.5516 (3.448%, 92.2%/yr) | -0.822% | -22.0% | $45.00 (0.000%) | LP fees $1.5873 + funding $0.0592 − hedge fees $0.0948 (119 trades); short 0.2973 vs LP 0.2931 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.57 | $3.8283 (8.507%, 227.5%/yr) | -0.947% | -25.3% | $45.00 (0.000%) | LP fees $3.9809 + funding $0.0700 − hedge fees $0.2226 (182 trades); short 0.3023 vs LP 0.3122 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0183 (-0.041%, -1.1%/yr) | -0.041% | -1.1% | $45.00 (0.000%) | Hypercore reports 8.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0918 (0.204%, 5.5%/yr) | 0.204% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0727 (0.162%, 4.3%/yr) | 0.162% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 6.04% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0905 (0.201%, 5.4%/yr) | 0.201% | 5.4% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.80% realised 24h, HyperLend 6.04% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
