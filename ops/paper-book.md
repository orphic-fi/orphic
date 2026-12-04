# Paper book, junior strategies

Marked 2026-12-04T07:23:50Z, 12.61 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.67 | $1.8979 (4.202%, 121.7%/yr) | -3.316% | -96.0% | $45.92 (1.665%) | in range -236260..-234240, 8 ranges, HYPE 62.42 |
| Nest ±20%, own rule | $43.28 | $1.1313 (2.514%, 72.8%/yr) | -3.816% | -110.5% | $45.75 (1.662%) | in range -237970..-233900, 3 ranges, HYPE 62.42 |
| Project X 0.05% ±10%, own rule | $43.57 | $2.9519 (6.560%, 189.9%/yr) | -3.179% | -92.0% | $45.86 (1.911%) | in range -235650..-233630, 8 ranges, HYPE 62.97 |
| Project X 0.05% ±20%, own rule | $43.74 | $1.5255 (3.390%, 98.2%/yr) | -2.792% | -80.8% | $45.86 (1.911%) | in range -237910..-233850, 3 ranges, HYPE 62.97 |
| Project X 0.3% ±10%, own rule | $43.38 | $3.6710 (8.158%, 236.2%/yr) | -3.608% | -104.5% | $45.96 (2.126%) | in range -235620..-233520, 8 ranges, HYPE 63.09 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.2353 (2.745%, 79.5%/yr) | -1.025% | -29.7% | $45.00 (0.000%) | LP fees $1.2706 + funding $0.0498 − hedge fees $0.0851 (107 trades); short 0.2212 vs LP 0.2065 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.34 | $2.9034 (6.452%, 186.8%/yr) | -1.477% | -42.8% | $45.00 (0.000%) | LP fees $3.0420 + funding $0.0569 − hedge fees $0.1955 (162 trades); short 0.4041 vs LP 0.3786 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0137 (0.030%, 0.9%/yr) | 0.030% | 0.9% | $45.00 (0.000%) | Hypercore reports 11.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0830 (0.185%, 5.3%/yr) | 0.185% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0673 (0.150%, 4.3%/yr) | 0.150% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0818 (0.182%, 5.3%/yr) | 0.182% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.32% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
