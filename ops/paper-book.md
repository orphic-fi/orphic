# Paper book, junior strategies

Marked 2026-12-04T09:54:09Z, 12.71 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.37 | $1.8993 (4.205%, 120.8%/yr) | -3.970% | -114.0% | $45.49 (0.732%) | in range -236260..-234240, 8 ranges, HYPE 61.29 |
| Nest ±20%, own rule | $43.01 | $1.1424 (2.539%, 72.9%/yr) | -4.422% | -127.0% | $45.33 (0.727%) | in range -237970..-233900, 3 ranges, HYPE 61.29 |
| Project X 0.05% ±10%, own rule | $43.01 | $3.0263 (6.725%, 193.1%/yr) | -4.415% | -126.8% | $45.37 (0.819%) | in range -235650..-233630, 8 ranges, HYPE 61.64 |
| Project X 0.05% ±20%, own rule | $43.45 | $1.5605 (3.468%, 99.6%/yr) | -3.446% | -98.9% | $45.37 (0.819%) | in range -237910..-233850, 3 ranges, HYPE 61.64 |
| Project X 0.3% ±10%, own rule | $42.83 | $3.7882 (8.418%, 241.7%/yr) | -4.812% | -138.2% | $45.45 (0.995%) | in range -235620..-233520, 8 ranges, HYPE 61.72 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.2652 (2.811%, 80.7%/yr) | -1.131% | -32.5% | $45.00 (0.000%) | LP fees $1.3016 + funding $0.0511 − hedge fees $0.0875 (109 trades); short 0.2345 vs LP 0.2379 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.26 | $2.9995 (6.666%, 191.4%/yr) | -1.639% | -47.1% | $45.00 (0.000%) | LP fees $3.1406 + funding $0.0593 − hedge fees $0.2004 (164 trades); short 0.4406 vs LP 0.4391 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0139 (0.031%, 0.9%/yr) | 0.031% | 0.9% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0838 (0.186%, 5.3%/yr) | 0.186% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0678 (0.151%, 4.3%/yr) | 0.151% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0826 (0.183%, 5.3%/yr) | 0.183% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.88% realised 24h, HyperLend 4.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
