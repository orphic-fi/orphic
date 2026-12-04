# Paper book, junior strategies

Marked 2026-12-04T04:52:37Z, 12.50 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.68 | $1.8968 (4.200%, 122.6%/yr) | -3.279% | -95.7% | $45.97 (1.778%) | in range -236260..-234240, 8 ranges, HYPE 62.56 |
| Nest ±20%, own rule | $43.31 | $1.1231 (2.496%, 72.9%/yr) | -3.763% | -109.9% | $45.80 (1.775%) | in range -237970..-233900, 3 ranges, HYPE 62.56 |
| Project X 0.05% ±10%, own rule | $43.50 | $2.9129 (6.473%, 189.0%/yr) | -3.337% | -97.4% | $45.83 (1.852%) | in range -235650..-233630, 8 ranges, HYPE 62.89 |
| Project X 0.05% ±20%, own rule | $43.71 | $1.5062 (3.347%, 97.7%/yr) | -2.873% | -83.9% | $45.83 (1.852%) | in range -237910..-233850, 3 ranges, HYPE 62.89 |
| Project X 0.3% ±10%, own rule | $43.30 | $3.6235 (8.052%, 235.1%/yr) | -3.782% | -110.4% | $45.93 (2.069%) | in range -235620..-233520, 8 ranges, HYPE 63.02 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.2182 (2.707%, 79.0%/yr) | -1.031% | -30.1% | $45.00 (0.000%) | LP fees $1.2535 + funding $0.0491 − hedge fees $0.0844 (106 trades); short 0.1973 vs LP 0.2081 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.35 | $2.8652 (6.367%, 185.9%/yr) | -1.454% | -42.5% | $45.00 (0.000%) | LP fees $3.0020 + funding $0.0556 − hedge fees $0.1924 (159 trades); short 0.3439 vs LP 0.3812 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0136 (0.030%, 0.9%/yr) | 0.030% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0821 (0.182%, 5.3%/yr) | 0.182% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0668 (0.148%, 4.3%/yr) | 0.148% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0809 (0.180%, 5.2%/yr) | 0.180% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 7.00% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
