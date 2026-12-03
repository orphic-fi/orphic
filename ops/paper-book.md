# Paper book, junior strategies

Marked 2026-12-03T10:20:24Z, 11.73 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.65 | $1.8845 (4.173%, 129.9%/yr) | -5.560% | -173.0% | $44.99 (-0.389%) | in range -236260..-234240, 8 ranges, HYPE 59.94 |
| Nest ±20%, own rule | $43.16 | $1.0279 (2.284%, 71.1%/yr) | -4.092% | -127.3% | $44.82 (-0.395%) | in range -235920..-231850, 2 ranges, HYPE 59.94 |
| Project X 0.05% ±10%, own rule | $43.58 | $2.4089 (5.353%, 166.6%/yr) | -3.149% | -98.0% | $44.91 (-0.196%) | in range -235770..-233760, 6 ranges, HYPE 60.41 |
| Project X 0.05% ±20%, own rule | $43.46 | $1.2272 (2.727%, 84.9%/yr) | -3.423% | -106.5% | $44.91 (-0.196%) | in range -235870..-231810, 2 ranges, HYPE 60.41 |
| Project X 0.3% ±10%, own rule | $43.00 | $2.9166 (6.481%, 201.7%/yr) | -4.455% | -138.6% | $44.93 (-0.157%) | in range -236820..-234780, 7 ranges, HYPE 60.33 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.73 | $0.9873 (2.194%, 68.3%/yr) | -0.590% | -18.4% | $45.00 (0.000%) | LP fees $1.0085 + funding $0.0472 − hedge fees $0.0685 (92 trades); short 0.4902 vs LP 0.4782 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.59 | $2.2832 (5.074%, 157.9%/yr) | -0.910% | -28.3% | $45.00 (0.000%) | LP fees $2.3932 + funding $0.0539 − hedge fees $0.1639 (145 trades); short 0.2175 vs LP 0.1954 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0047 (0.010%, 0.3%/yr) | 0.010% | 0.3% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0767 (0.170%, 5.3%/yr) | 0.170% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0629 (0.140%, 4.4%/yr) | 0.140% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0755 (0.168%, 5.2%/yr) | 0.168% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.00% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
