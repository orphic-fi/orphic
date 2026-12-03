# Paper book, junior strategies

Marked 2026-12-03T23:50:05Z, 12.29 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.07 | $1.8954 (4.197%, 124.6%/yr) | -2.424% | -72.0% | $46.80 (3.629%) | in range -236260..-234240, 8 ranges, HYPE 64.80 |
| Nest ±20%, own rule | $43.75 | $1.1120 (2.471%, 73.4%/yr) | -2.774% | -82.4% | $46.63 (3.628%) | in range -237970..-233900, 3 ranges, HYPE 64.80 |
| Project X 0.05% ±10%, own rule | $44.39 | $2.8616 (6.359%, 188.8%/yr) | -1.346% | -40.0% | $46.76 (3.908%) | in range -235650..-233630, 8 ranges, HYPE 65.39 |
| Project X 0.05% ±20%, own rule | $44.19 | $1.4840 (3.298%, 97.9%/yr) | -1.808% | -53.7% | $46.76 (3.908%) | in range -237910..-233850, 3 ranges, HYPE 65.39 |
| Project X 0.3% ±10%, own rule | $44.15 | $3.5630 (7.918%, 235.1%/yr) | -1.897% | -56.3% | $46.79 (3.986%) | in range -235620..-233520, 8 ranges, HYPE 65.34 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.1995 (2.666%, 79.2%/yr) | -1.042% | -30.9% | $45.00 (0.000%) | LP fees $1.2339 + funding $0.0484 − hedge fees $0.0828 (102 trades); short 0.1411 vs LP 0.1518 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.33 | $2.8153 (6.256%, 185.8%/yr) | -1.487% | -44.2% | $45.00 (0.000%) | LP fees $2.9511 + funding $0.0544 − hedge fees $0.1902 (156 trades); short 0.2684 vs LP 0.2837 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0134 (0.030%, 0.9%/yr) | 0.030% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0805 (0.179%, 5.3%/yr) | 0.179% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0657 (0.146%, 4.3%/yr) | 0.146% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.24% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0793 (0.176%, 5.2%/yr) | 0.176% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 8.09% realised 24h, HyperLend 4.24% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
