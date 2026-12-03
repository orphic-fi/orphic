# Paper book, junior strategies

Marked 2026-12-03T01:18:32Z, 11.35 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.85 | $1.7896 (3.963%, 127.4%/yr) | -2.918% | -93.8% | $46.24 (2.380%) | in range -235470..-233450, 6 ranges, HYPE 63.29 |
| Nest ±20%, own rule | $45.03 | $0.9627 (2.139%, 68.8%/yr) | 0.065% | 2.1% | $46.07 (2.378%) | in range -235920..-231850, 2 ranges, HYPE 63.29 |
| Project X 0.05% ±10%, own rule | $44.79 | $2.2149 (4.922%, 158.3%/yr) | -0.472% | -15.2% | $46.01 (2.236%) | in range -235770..-233760, 6 ranges, HYPE 63.36 |
| Project X 0.05% ±20%, own rule | $45.07 | $1.1342 (2.520%, 81.0%/yr) | 0.160% | 5.1% | $46.01 (2.236%) | in range -235870..-231810, 2 ranges, HYPE 63.36 |
| Project X 0.3% ±10%, own rule | $45.17 | $2.6576 (5.906%, 189.9%/yr) | 0.375% | 12.0% | $46.09 (2.422%) | in range -235740..-233640, 6 ranges, HYPE 63.45 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.77 | $0.9156 (2.035%, 65.4%/yr) | -0.516% | -16.6% | $45.00 (0.000%) | LP fees $0.9369 + funding $0.0446 − hedge fees $0.0659 (90 trades); short 0.3970 vs LP 0.4144 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.99 | $2.0777 (4.617%, 148.4%/yr) | -0.025% | -0.8% | $45.00 (0.000%) | LP fees $2.1767 + funding $0.0519 − hedge fees $0.1509 (138 trades); short 0.3173 vs LP 0.3375 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0010 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 10.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0714 (0.159%, 5.1%/yr) | 0.159% | 5.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0611 (0.136%, 4.4%/yr) | 0.136% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.96% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0702 (0.156%, 5.0%/yr) | 0.156% | 5.0% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.21% realised 24h, HyperLend 3.96% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
