# Paper book, junior strategies

Marked 2026-12-04T03:53:53Z, 12.46 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.80 | $1.8965 (4.199%, 123.0%/yr) | -3.023% | -88.5% | $46.16 (2.211%) | in range -236260..-234240, 8 ranges, HYPE 63.08 |
| Nest ±20%, own rule | $43.42 | $1.1211 (2.491%, 73.0%/yr) | -3.505% | -102.7% | $45.99 (2.209%) | in range -237970..-233900, 3 ranges, HYPE 63.08 |
| Project X 0.05% ±10%, own rule | $43.76 | $2.9047 (6.455%, 189.1%/yr) | -2.745% | -80.4% | $46.07 (2.381%) | in range -235650..-233630, 8 ranges, HYPE 63.54 |
| Project X 0.05% ±20%, own rule | $43.85 | $1.5030 (3.340%, 97.8%/yr) | -2.560% | -75.0% | $46.07 (2.381%) | in range -237910..-233850, 3 ranges, HYPE 63.54 |
| Project X 0.3% ±10%, own rule | $43.56 | $3.6160 (8.036%, 235.4%/yr) | -3.205% | -93.9% | $46.16 (2.577%) | in range -235620..-233520, 8 ranges, HYPE 63.64 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.2156 (2.701%, 79.1%/yr) | -1.029% | -30.2% | $45.00 (0.000%) | LP fees $1.2507 + funding $0.0489 − hedge fees $0.0840 (105 trades); short 0.1842 vs LP 0.1933 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.35 | $2.8587 (6.353%, 186.1%/yr) | -1.439% | -42.2% | $45.00 (0.000%) | LP fees $2.9957 + funding $0.0554 − hedge fees $0.1924 (159 trades); short 0.3439 vs LP 0.3549 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0137 (0.030%, 0.9%/yr) | 0.030% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0817 (0.182%, 5.3%/yr) | 0.182% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0666 (0.148%, 4.3%/yr) | 0.148% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0805 (0.179%, 5.2%/yr) | 0.179% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 7.14% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
