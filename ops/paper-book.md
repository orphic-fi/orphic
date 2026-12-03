# Paper book, junior strategies

Marked 2026-12-03T16:05:14Z, 11.97 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.05 | $1.8907 (4.186%, 127.7%/yr) | -2.459% | -75.0% | $47.01 (4.080%) | in range -236260..-234240, 8 ranges, HYPE 65.35 |
| Nest ±20%, own rule | $43.81 | $1.0760 (2.391%, 72.9%/yr) | -2.649% | -80.8% | $46.84 (4.080%) | in range -237970..-233900, 3 ranges, HYPE 65.35 |
| Project X 0.05% ±10%, own rule | $44.11 | $2.6979 (5.995%, 182.8%/yr) | -1.969% | -60.1% | $46.98 (4.390%) | OUT -236630..-234620, 7 ranges, HYPE 65.97 |
| Project X 0.05% ±20%, own rule | $44.18 | $1.3839 (3.075%, 93.8%/yr) | -1.820% | -55.5% | $46.98 (4.390%) | in range -237910..-233850, 3 ranges, HYPE 65.97 |
| Project X 0.3% ±10%, own rule | $44.06 | $3.2726 (7.272%, 221.8%/yr) | -2.095% | -63.9% | $47.03 (4.506%) | in range -235620..-233520, 8 ranges, HYPE 65.97 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.56 | $1.1143 (2.476%, 75.5%/yr) | -0.978% | -29.8% | $45.00 (0.000%) | LP fees $1.1451 + funding $0.0480 − hedge fees $0.0788 (97 trades); short 0.1480 vs LP 0.1384 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.28 | $2.5770 (5.727%, 174.6%/yr) | -1.601% | -48.8% | $45.00 (0.000%) | LP fees $2.7066 + funding $0.0537 − hedge fees $0.1833 (151 trades); short 0.2825 vs LP 0.2563 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0097 (0.021%, 0.7%/yr) | 0.021% | 0.7% | $45.00 (0.000%) | Hypercore reports 11.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0785 (0.174%, 5.3%/yr) | 0.174% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0640 (0.142%, 4.3%/yr) | 0.142% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0772 (0.172%, 5.2%/yr) | 0.172% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.85% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
