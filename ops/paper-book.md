# Paper book, junior strategies

Marked 2026-12-03T11:34:10Z, 11.78 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.24 | $1.8850 (4.174%, 129.3%/yr) | -6.476% | -200.7% | $44.61 (-1.216%) | in range -236260..-234240, 8 ranges, HYPE 58.94 |
| Nest ±20%, own rule | $42.52 | $1.0321 (2.294%, 71.1%/yr) | -5.507% | -170.6% | $44.45 (-1.224%) | in range -235920..-231850, 2 ranges, HYPE 58.94 |
| Project X 0.05% ±10%, own rule | $43.08 | $2.4315 (5.403%, 167.4%/yr) | -4.260% | -132.0% | $44.58 (-0.933%) | in range -235770..-233760, 6 ranges, HYPE 59.52 |
| Project X 0.05% ±20%, own rule | $42.90 | $1.2375 (2.750%, 85.2%/yr) | -4.657% | -144.3% | $44.58 (-0.933%) | in range -235870..-231810, 2 ranges, HYPE 59.52 |
| Project X 0.3% ±10%, own rule | $42.86 | $2.9377 (6.528%, 202.3%/yr) | -4.763% | -147.6% | $44.68 (-0.707%) | in range -236820..-234780, 7 ranges, HYPE 59.66 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.9970 (2.216%, 68.7%/yr) | -0.562% | -17.4% | $45.00 (0.000%) | LP fees $1.0164 + funding $0.0490 − hedge fees $0.0685 (92 trades); short 0.4902 vs LP 0.4984 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.61 | $2.3023 (5.116%, 158.5%/yr) | -0.873% | -27.1% | $45.00 (0.000%) | LP fees $2.4118 + funding $0.0547 − hedge fees $0.1642 (146 trades); short 0.2045 vs LP 0.2290 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0054 (0.012%, 0.4%/yr) | 0.012% | 0.4% | $45.00 (0.000%) | Hypercore reports 11.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0772 (0.172%, 5.3%/yr) | 0.172% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0631 (0.140%, 4.3%/yr) | 0.140% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0760 (0.169%, 5.2%/yr) | 0.169% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.90% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
