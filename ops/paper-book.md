# Paper book, junior strategies

Marked 2026-12-03T21:50:05Z, 12.21 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.01 | $1.8946 (4.195%, 125.4%/yr) | -2.564% | -76.7% | $46.66 (3.311%) | in range -236260..-234240, 8 ranges, HYPE 64.41 |
| Nest ±20%, own rule | $43.68 | $1.1063 (2.458%, 73.5%/yr) | -2.941% | -87.9% | $46.49 (3.310%) | in range -237970..-233900, 3 ranges, HYPE 64.41 |
| Project X 0.05% ±10%, own rule | $44.25 | $2.8263 (6.281%, 187.8%/yr) | -1.670% | -49.9% | $46.63 (3.628%) | in range -235650..-233630, 8 ranges, HYPE 65.05 |
| Project X 0.05% ±20%, own rule | $44.11 | $1.4663 (3.258%, 97.4%/yr) | -1.979% | -59.2% | $46.63 (3.628%) | in range -237910..-233850, 3 ranges, HYPE 65.05 |
| Project X 0.3% ±10%, own rule | $44.05 | $3.5185 (7.819%, 233.8%/yr) | -2.117% | -63.3% | $46.73 (3.852%) | in range -235620..-233520, 8 ranges, HYPE 65.18 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.1844 (2.632%, 78.7%/yr) | -1.052% | -31.4% | $45.00 (0.000%) | LP fees $1.2181 + funding $0.0481 − hedge fees $0.0819 (100 trades); short 0.1718 vs LP 0.1591 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.30 | $2.7789 (6.175%, 184.6%/yr) | -1.547% | -46.3% | $45.00 (0.000%) | LP fees $2.9136 + funding $0.0539 − hedge fees $0.1887 (154 trades); short 0.3219 vs LP 0.2900 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0133 (0.030%, 0.9%/yr) | 0.030% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0799 (0.178%, 5.3%/yr) | 0.178% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0652 (0.145%, 4.3%/yr) | 0.145% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.43% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0787 (0.175%, 5.2%/yr) | 0.175% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 8.64% realised 24h, HyperLend 5.43% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
