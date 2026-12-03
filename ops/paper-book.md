# Paper book, junior strategies

Marked 2026-12-03T20:05:24Z, 12.13 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.48 | $1.8929 (4.191%, 126.1%/yr) | -3.732% | -112.2% | $45.76 (1.327%) | in range -236260..-234240, 8 ranges, HYPE 62.01 |
| Nest ±20%, own rule | $43.15 | $1.0928 (2.429%, 73.0%/yr) | -4.121% | -123.9% | $45.60 (1.323%) | in range -237970..-233900, 3 ranges, HYPE 62.01 |
| Project X 0.05% ±10%, own rule | $43.19 | $2.7549 (6.122%, 184.1%/yr) | -4.018% | -120.9% | $45.71 (1.581%) | in range -235650..-233630, 8 ranges, HYPE 62.57 |
| Project X 0.05% ±20%, own rule | $43.55 | $1.4282 (3.174%, 95.5%/yr) | -3.219% | -96.8% | $45.71 (1.581%) | in range -237910..-233850, 3 ranges, HYPE 62.57 |
| Project X 0.3% ±10%, own rule | $42.87 | $3.3871 (7.527%, 226.4%/yr) | -4.737% | -142.5% | $45.77 (1.722%) | in range -235620..-233520, 8 ranges, HYPE 62.60 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.1519 (2.560%, 77.0%/yr) | -1.025% | -30.8% | $45.00 (0.000%) | LP fees $1.1844 + funding $0.0481 − hedge fees $0.0807 (99 trades); short 0.2129 vs LP 0.2152 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.28 | $2.6703 (5.934%, 178.5%/yr) | -1.609% | -48.4% | $45.00 (0.000%) | LP fees $2.8030 + funding $0.0539 − hedge fees $0.1865 (153 trades); short 0.3957 vs LP 0.3978 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0107 (0.024%, 0.7%/yr) | 0.024% | 0.7% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0794 (0.177%, 5.3%/yr) | 0.177% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0648 (0.144%, 4.3%/yr) | 0.144% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.96% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0782 (0.174%, 5.2%/yr) | 0.174% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 9.08% realised 24h, HyperLend 3.96% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
