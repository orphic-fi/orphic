# Paper book, junior strategies

Marked 2026-12-04T09:38:49Z, 12.70 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.47 | $1.8992 (4.205%, 120.9%/yr) | -3.748% | -107.7% | $45.62 (1.007%) | in range -236260..-234240, 8 ranges, HYPE 61.63 |
| Nest ±20%, own rule | $43.10 | $1.1419 (2.538%, 72.9%/yr) | -4.229% | -121.5% | $45.45 (1.003%) | in range -237970..-233900, 3 ranges, HYPE 61.63 |
| Project X 0.05% ±10%, own rule | $43.24 | $3.0244 (6.721%, 193.2%/yr) | -3.902% | -112.1% | $45.54 (1.204%) | in range -235650..-233630, 8 ranges, HYPE 62.11 |
| Project X 0.05% ±20%, own rule | $43.57 | $1.5602 (3.467%, 99.6%/yr) | -3.177% | -91.3% | $45.54 (1.204%) | in range -237910..-233850, 3 ranges, HYPE 62.11 |
| Project X 0.3% ±10%, own rule | $42.95 | $3.7856 (8.412%, 241.8%/yr) | -4.558% | -131.0% | $45.53 (1.184%) | in range -235620..-233520, 8 ranges, HYPE 61.95 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.2648 (2.811%, 80.8%/yr) | -1.137% | -32.7% | $45.00 (0.000%) | LP fees $1.3013 + funding $0.0511 − hedge fees $0.0875 (109 trades); short 0.2345 vs LP 0.2268 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.26 | $2.9974 (6.661%, 191.4%/yr) | -1.649% | -47.4% | $45.00 (0.000%) | LP fees $3.1385 + funding $0.0593 − hedge fees $0.2004 (164 trades); short 0.4406 vs LP 0.4290 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0141 (0.031%, 0.9%/yr) | 0.031% | 0.9% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0837 (0.186%, 5.3%/yr) | 0.186% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0678 (0.151%, 4.3%/yr) | 0.151% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.83% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0825 (0.183%, 5.3%/yr) | 0.183% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.92% realised 24h, HyperLend 4.83% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
