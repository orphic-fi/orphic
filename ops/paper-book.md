# Paper book, junior strategies

Marked 2026-12-03T11:49:31Z, 11.79 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.38 | $1.8852 (4.174%, 129.2%/yr) | -6.173% | -191.1% | $44.73 (-0.965%) | in range -236260..-234240, 8 ranges, HYPE 59.24 |
| Nest ±20%, own rule | $42.72 | $1.0332 (2.296%, 71.1%/yr) | -5.064% | -156.8% | $44.56 (-0.972%) | in range -235920..-231850, 2 ranges, HYPE 59.24 |
| Project X 0.05% ±10%, own rule | $43.28 | $2.4394 (5.421%, 167.8%/yr) | -3.821% | -118.3% | $44.70 (-0.674%) | in range -235770..-233760, 6 ranges, HYPE 59.83 |
| Project X 0.05% ±20%, own rule | $43.11 | $1.2417 (2.759%, 85.4%/yr) | -4.198% | -130.0% | $44.70 (-0.674%) | in range -235870..-231810, 2 ranges, HYPE 59.83 |
| Project X 0.3% ±10%, own rule | $42.89 | $2.9485 (6.552%, 202.8%/yr) | -4.691% | -145.2% | $44.71 (-0.636%) | in range -236820..-234780, 7 ranges, HYPE 59.75 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $1.0003 (2.223%, 68.8%/yr) | -0.552% | -17.1% | $45.00 (0.000%) | LP fees $1.0197 + funding $0.0490 − hedge fees $0.0685 (92 trades); short 0.4902 vs LP 0.4913 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.62 | $2.3118 (5.137%, 159.0%/yr) | -0.848% | -26.3% | $45.00 (0.000%) | LP fees $2.4213 + funding $0.0547 − hedge fees $0.1642 (146 trades); short 0.2045 vs LP 0.2248 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0049 (0.011%, 0.3%/yr) | 0.011% | 0.3% | $45.00 (0.000%) | Hypercore reports 11.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0774 (0.172%, 5.3%/yr) | 0.172% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0632 (0.140%, 4.3%/yr) | 0.140% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0761 (0.169%, 5.2%/yr) | 0.169% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.90% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
