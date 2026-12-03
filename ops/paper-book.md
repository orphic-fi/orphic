# Paper book, junior strategies

Marked 2026-12-03T02:19:53Z, 11.40 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.01 | $1.7897 (3.963%, 126.9%/yr) | -2.554% | -81.8% | $46.33 (2.588%) | in range -235470..-233450, 6 ranges, HYPE 63.54 |
| Nest ±20%, own rule | $45.16 | $0.9654 (2.145%, 68.7%/yr) | 0.365% | 11.7% | $46.16 (2.586%) | in range -235920..-231850, 2 ranges, HYPE 63.54 |
| Project X 0.05% ±10%, own rule | $44.92 | $2.2233 (4.941%, 158.3%/yr) | -0.173% | -5.5% | $46.13 (2.508%) | in range -235770..-233760, 6 ranges, HYPE 63.69 |
| Project X 0.05% ±20%, own rule | $45.25 | $1.1387 (2.530%, 81.1%/yr) | 0.560% | 17.9% | $46.13 (2.508%) | in range -235870..-231810, 2 ranges, HYPE 63.69 |
| Project X 0.3% ±10%, own rule | $45.34 | $2.6678 (5.928%, 189.9%/yr) | 0.749% | 24.0% | $46.24 (2.750%) | in range -235740..-233640, 6 ranges, HYPE 63.85 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.9193 (2.043%, 65.4%/yr) | -0.498% | -15.9% | $45.00 (0.000%) | LP fees $0.9403 + funding $0.0449 − hedge fees $0.0659 (90 trades); short 0.3970 vs LP 0.4077 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.00 | $2.0862 (4.636%, 148.5%/yr) | 0.004% | 0.1% | $45.00 (0.000%) | LP fees $2.1851 + funding $0.0521 − hedge fees $0.1509 (138 trades); short 0.3173 vs LP 0.3203 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0007 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 10.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0720 (0.160%, 5.1%/yr) | 0.160% | 5.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0613 (0.136%, 4.4%/yr) | 0.136% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0708 (0.157%, 5.0%/yr) | 0.157% | 5.0% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.24% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
