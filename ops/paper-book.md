# Paper book, junior strategies

Marked 2026-12-03T09:49:37Z, 11.71 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.67 | $1.8834 (4.170%, 130.0%/yr) | -5.513% | -171.9% | $45.03 (-0.307%) | in range -236260..-234240, 8 ranges, HYPE 60.04 |
| Nest ±20%, own rule | $43.21 | $1.0192 (2.265%, 70.6%/yr) | -3.974% | -123.9% | $44.86 (-0.313%) | in range -235920..-231850, 2 ranges, HYPE 60.04 |
| Project X 0.05% ±10%, own rule | $43.51 | $2.3684 (5.263%, 164.1%/yr) | -3.320% | -103.5% | $44.89 (-0.249%) | in range -235770..-233760, 6 ranges, HYPE 60.35 |
| Project X 0.05% ±20%, own rule | $43.40 | $1.2071 (2.682%, 83.6%/yr) | -3.556% | -110.9% | $44.89 (-0.249%) | in range -235870..-231810, 2 ranges, HYPE 60.35 |
| Project X 0.3% ±10%, own rule | $43.91 | $2.8557 (6.346%, 197.9%/yr) | -2.419% | -75.4% | $44.99 (-0.030%) | in range -235740..-233640, 6 ranges, HYPE 60.48 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.73 | $0.9714 (2.159%, 67.3%/yr) | -0.591% | -18.4% | $45.00 (0.000%) | LP fees $0.9930 + funding $0.0460 − hedge fees $0.0676 (91 trades); short 0.4593 vs LP 0.4795 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.91 | $2.2346 (4.966%, 154.8%/yr) | -0.189% | -5.9% | $45.00 (0.000%) | LP fees $2.3397 + funding $0.0531 − hedge fees $0.1582 (143 trades); short 0.4335 vs LP 0.4728 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0118 (0.026%, 0.8%/yr) | 0.026% | 0.8% | $45.00 (0.000%) | Hypercore reports 11.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0765 (0.170%, 5.3%/yr) | 0.170% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0628 (0.140%, 4.4%/yr) | 0.140% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.83% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0752 (0.167%, 5.2%/yr) | 0.167% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.00% realised 24h, HyperLend 3.83% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
