# Paper book, junior strategies

Marked 2026-12-03T20:20:47Z, 12.15 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.84 | $1.8934 (4.192%, 126.0%/yr) | -2.929% | -88.0% | $46.33 (2.590%) | in range -236260..-234240, 8 ranges, HYPE 63.54 |
| Nest ±20%, own rule | $43.50 | $1.0971 (2.438%, 73.3%/yr) | -3.341% | -100.4% | $46.16 (2.588%) | in range -237970..-233900, 3 ranges, HYPE 63.54 |
| Project X 0.05% ±10%, own rule | $43.90 | $2.7739 (6.164%, 185.2%/yr) | -2.438% | -73.3% | $46.33 (2.945%) | in range -235650..-233630, 8 ranges, HYPE 64.22 |
| Project X 0.05% ±20%, own rule | $43.93 | $1.4395 (3.199%, 96.1%/yr) | -2.385% | -71.7% | $46.33 (2.945%) | in range -237910..-233850, 3 ranges, HYPE 64.22 |
| Project X 0.3% ±10%, own rule | $43.67 | $3.4285 (7.619%, 229.0%/yr) | -2.961% | -89.0% | $46.44 (3.191%) | in range -235620..-233520, 8 ranges, HYPE 64.38 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.52 | $1.1619 (2.582%, 77.6%/yr) | -1.069% | -32.1% | $45.00 (0.000%) | LP fees $1.1944 + funding $0.0481 − hedge fees $0.0807 (99 trades); short 0.2129 vs LP 0.1774 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.25 | $2.7052 (6.012%, 180.7%/yr) | -1.678% | -50.4% | $45.00 (0.000%) | LP fees $2.8379 + funding $0.0539 − hedge fees $0.1865 (153 trades); short 0.3957 vs LP 0.3224 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0118 (0.026%, 0.8%/yr) | 0.026% | 0.8% | $45.00 (0.000%) | Hypercore reports 11.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0795 (0.177%, 5.3%/yr) | 0.177% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0649 (0.144%, 4.3%/yr) | 0.144% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.96% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0782 (0.174%, 5.2%/yr) | 0.174% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 8.98% realised 24h, HyperLend 3.96% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
