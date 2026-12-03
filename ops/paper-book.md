# Paper book, junior strategies

Marked 2026-12-03T12:04:52Z, 11.80 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.97 | $1.8854 (4.175%, 129.1%/yr) | -7.066% | -218.5% | $44.40 (-1.696%) | in range -236260..-234240, 8 ranges, HYPE 58.36 |
| Nest ±20%, own rule | $42.14 | $1.0349 (2.300%, 71.1%/yr) | -6.356% | -196.6% | $44.23 (-1.705%) | in range -235920..-231850, 2 ranges, HYPE 58.36 |
| Project X 0.05% ±10%, own rule | $42.66 | $2.4471 (5.438%, 168.2%/yr) | -5.200% | -160.8% | $44.32 (-1.520%) | in range -236630..-234620, 7 ranges, HYPE 58.80 |
| Project X 0.05% ±20%, own rule | $42.44 | $1.2445 (2.766%, 85.5%/yr) | -5.679% | -175.6% | $44.32 (-1.520%) | in range -235870..-231810, 2 ranges, HYPE 58.80 |
| Project X 0.3% ±10%, own rule | $42.63 | $2.9596 (6.577%, 203.4%/yr) | -5.269% | -163.0% | $44.36 (-1.431%) | in range -236820..-234780, 7 ranges, HYPE 58.79 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.74 | $1.0027 (2.228%, 68.9%/yr) | -0.573% | -17.7% | $45.00 (0.000%) | LP fees $1.0218 + funding $0.0494 − hedge fees $0.0685 (92 trades); short 0.4902 vs LP 0.5147 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.60 | $2.3202 (5.156%, 159.5%/yr) | -0.894% | -27.6% | $45.00 (0.000%) | LP fees $2.4311 + funding $0.0549 − hedge fees $0.1658 (147 trades); short 0.2618 vs LP 0.2740 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0051 (0.011%, 0.3%/yr) | 0.011% | 0.3% | $45.00 (0.000%) | Hypercore reports 11.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0775 (0.172%, 5.3%/yr) | 0.172% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0632 (0.141%, 4.3%/yr) | 0.141% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0763 (0.169%, 5.2%/yr) | 0.169% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.90% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
