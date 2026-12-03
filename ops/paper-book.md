# Paper book, junior strategies

Marked 2026-12-03T02:50:31Z, 11.42 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.12 | $1.7897 (3.963%, 126.7%/yr) | -2.314% | -74.0% | $46.39 (2.725%) | in range -235470..-233450, 6 ranges, HYPE 63.71 |
| Nest ±20%, own rule | $45.25 | $0.9663 (2.147%, 68.7%/yr) | 0.561% | 17.9% | $46.23 (2.723%) | in range -235920..-231850, 2 ranges, HYPE 63.71 |
| Project X 0.05% ±10%, own rule | $45.02 | $2.2263 (4.947%, 158.2%/yr) | 0.034% | 1.1% | $46.22 (2.710%) | in range -235770..-233760, 6 ranges, HYPE 63.93 |
| Project X 0.05% ±20%, own rule | $45.38 | $1.1404 (2.534%, 81.0%/yr) | 0.850% | 27.2% | $46.22 (2.710%) | in range -235870..-231810, 2 ranges, HYPE 63.93 |
| Project X 0.3% ±10%, own rule | $45.31 | $2.6708 (5.935%, 189.8%/yr) | 0.698% | 22.3% | $46.21 (2.695%) | in range -235740..-233640, 6 ranges, HYPE 63.78 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.9207 (2.046%, 65.4%/yr) | -0.491% | -15.7% | $45.00 (0.000%) | LP fees $0.9417 + funding $0.0449 − hedge fees $0.0659 (90 trades); short 0.3970 vs LP 0.4027 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.00 | $2.0887 (4.642%, 148.4%/yr) | 0.009% | 0.3% | $45.00 (0.000%) | LP fees $2.1875 + funding $0.0521 − hedge fees $0.1509 (138 trades); short 0.3173 vs LP 0.3232 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0006 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 10.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0723 (0.161%, 5.1%/yr) | 0.161% | 5.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0615 (0.137%, 4.4%/yr) | 0.137% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0710 (0.158%, 5.0%/yr) | 0.158% | 5.0% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.31% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
