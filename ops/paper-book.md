# Paper book, junior strategies

Marked 2026-12-04T04:09:12Z, 12.47 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.72 | $1.8966 (4.199%, 122.9%/yr) | -3.188% | -93.3% | $46.04 (1.934%) | in range -236260..-234240, 8 ranges, HYPE 62.75 |
| Nest ±20%, own rule | $43.35 | $1.1214 (2.492%, 72.9%/yr) | -3.670% | -107.4% | $45.87 (1.931%) | in range -237970..-233900, 3 ranges, HYPE 62.75 |
| Project X 0.05% ±10%, own rule | $43.64 | $2.9067 (6.459%, 189.1%/yr) | -3.025% | -88.5% | $45.96 (2.129%) | in range -235650..-233630, 8 ranges, HYPE 63.23 |
| Project X 0.05% ±20%, own rule | $43.78 | $1.5036 (3.341%, 97.8%/yr) | -2.708% | -79.2% | $45.96 (2.129%) | in range -237910..-233850, 3 ranges, HYPE 63.23 |
| Project X 0.3% ±10%, own rule | $43.44 | $3.6180 (8.040%, 235.3%/yr) | -3.476% | -101.7% | $46.05 (2.336%) | in range -235620..-233520, 8 ranges, HYPE 63.35 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.2159 (2.702%, 79.1%/yr) | -1.032% | -30.2% | $45.00 (0.000%) | LP fees $1.2512 + funding $0.0491 − hedge fees $0.0844 (106 trades); short 0.1973 vs LP 0.2003 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.35 | $2.8606 (6.357%, 186.1%/yr) | -1.444% | -42.3% | $45.00 (0.000%) | LP fees $2.9974 + funding $0.0556 − hedge fees $0.1924 (159 trades); short 0.3439 vs LP 0.3673 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0139 (0.031%, 0.9%/yr) | 0.031% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0819 (0.182%, 5.3%/yr) | 0.182% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0666 (0.148%, 4.3%/yr) | 0.148% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.94% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0806 (0.179%, 5.2%/yr) | 0.179% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 7.14% realised 24h, HyperLend 3.94% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
