# Paper book, junior strategies

Marked 2026-12-03T15:03:43Z, 11.93 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.55 | $1.8895 (4.184%, 128.0%/yr) | -3.570% | -109.3% | $45.95 (1.734%) | in range -236260..-234240, 8 ranges, HYPE 62.51 |
| Nest ±20%, own rule | $43.24 | $1.0667 (2.371%, 72.6%/yr) | -3.916% | -119.9% | $45.78 (1.731%) | in range -237970..-233900, 3 ranges, HYPE 62.51 |
| Project X 0.05% ±10%, own rule | $43.91 | $2.6775 (5.950%, 182.1%/yr) | -2.415% | -73.9% | $45.88 (1.948%) | in range -236630..-234620, 7 ranges, HYPE 63.01 |
| Project X 0.05% ±20%, own rule | $43.58 | $1.3544 (3.010%, 92.1%/yr) | -3.150% | -96.4% | $45.88 (1.948%) | in range -237910..-233850, 3 ranges, HYPE 63.01 |
| Project X 0.3% ±10%, own rule | $43.73 | $3.2448 (7.211%, 220.7%/yr) | -2.830% | -86.6% | $45.96 (2.144%) | in range -236820..-234780, 7 ranges, HYPE 63.11 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.59 | $1.0901 (2.423%, 74.1%/yr) | -0.905% | -27.7% | $45.00 (0.000%) | LP fees $1.1190 + funding $0.0485 − hedge fees $0.0774 (96 trades); short 0.1966 vs LP 0.2043 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.29 | $2.5605 (5.690%, 174.2%/yr) | -1.574% | -48.2% | $45.00 (0.000%) | LP fees $2.6825 + funding $0.0544 − hedge fees $0.1764 (150 trades); short 0.0471 vs LP 0.0640 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0085 (0.019%, 0.6%/yr) | 0.019% | 0.6% | $45.00 (0.000%) | Hypercore reports 11.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0782 (0.174%, 5.3%/yr) | 0.174% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0638 (0.142%, 4.3%/yr) | 0.142% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.88% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0770 (0.171%, 5.2%/yr) | 0.171% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.22% realised 24h, HyperLend 3.88% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
