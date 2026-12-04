# Paper book, junior strategies

Marked 2026-12-04T09:08:10Z, 12.68 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.42 | $1.8990 (4.205%, 121.0%/yr) | -3.865% | -111.3% | $45.56 (0.870%) | in range -236260..-234240, 8 ranges, HYPE 61.46 |
| Nest ±20%, own rule | $43.05 | $1.1404 (2.534%, 73.0%/yr) | -4.328% | -124.6% | $45.39 (0.866%) | in range -237970..-233900, 3 ranges, HYPE 61.46 |
| Project X 0.05% ±10%, own rule | $43.10 | $3.0145 (6.699%, 192.9%/yr) | -4.216% | -121.4% | $45.44 (0.984%) | in range -235650..-233630, 8 ranges, HYPE 61.84 |
| Project X 0.05% ±20%, own rule | $43.50 | $1.5549 (3.455%, 99.5%/yr) | -3.341% | -96.2% | $45.44 (0.984%) | in range -237910..-233850, 3 ranges, HYPE 61.84 |
| Project X 0.3% ±10%, own rule | $42.91 | $3.7761 (8.391%, 241.6%/yr) | -4.647% | -133.8% | $45.51 (1.134%) | in range -235620..-233520, 8 ranges, HYPE 61.89 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.2602 (2.800%, 80.6%/yr) | -1.143% | -32.9% | $45.00 (0.000%) | LP fees $1.2967 + funding $0.0511 − hedge fees $0.0875 (109 trades); short 0.2345 vs LP 0.2331 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.25 | $2.9894 (6.643%, 191.2%/yr) | -1.664% | -47.9% | $45.00 (0.000%) | LP fees $3.1305 + funding $0.0593 − hedge fees $0.2004 (164 trades); short 0.4406 vs LP 0.4316 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0139 (0.031%, 0.9%/yr) | 0.031% | 0.9% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0836 (0.186%, 5.3%/yr) | 0.186% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0677 (0.150%, 4.3%/yr) | 0.150% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.05% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0823 (0.183%, 5.3%/yr) | 0.183% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.98% realised 24h, HyperLend 4.05% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
