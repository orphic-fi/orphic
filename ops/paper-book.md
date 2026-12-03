# Paper book, junior strategies

Marked 2026-12-03T00:53:35Z, 11.34 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.23 | $1.7896 (3.963%, 127.6%/yr) | -2.078% | -66.9% | $46.46 (2.864%) | in range -235470..-233450, 6 ranges, HYPE 63.87 |
| Nest ±20%, own rule | $45.33 | $0.9619 (2.138%, 68.8%/yr) | 0.744% | 24.0% | $46.29 (2.862%) | in range -235920..-231850, 2 ranges, HYPE 63.87 |
| Project X 0.05% ±10%, own rule | $44.98 | $2.2102 (4.912%, 158.2%/yr) | -0.047% | -1.5% | $46.20 (2.663%) | in range -235770..-233760, 6 ranges, HYPE 63.88 |
| Project X 0.05% ±20%, own rule | $45.35 | $1.1324 (2.516%, 81.0%/yr) | 0.767% | 24.7% | $46.20 (2.663%) | in range -235870..-231810, 2 ranges, HYPE 63.88 |
| Project X 0.3% ±10%, own rule | $45.39 | $2.6518 (5.893%, 189.8%/yr) | 0.875% | 28.2% | $46.31 (2.905%) | in range -235740..-233640, 6 ranges, HYPE 64.04 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.77 | $0.9141 (2.031%, 65.4%/yr) | -0.506% | -16.3% | $45.00 (0.000%) | LP fees $0.9355 + funding $0.0445 − hedge fees $0.0659 (90 trades); short 0.3970 vs LP 0.4038 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.99 | $2.0736 (4.608%, 148.4%/yr) | -0.018% | -0.6% | $45.00 (0.000%) | LP fees $2.1719 + funding $0.0517 − hedge fees $0.1501 (137 trades); short 0.2905 vs LP 0.3121 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0012 (-0.003%, -0.1%/yr) | -0.003% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0712 (0.158%, 5.1%/yr) | 0.158% | 5.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0610 (0.136%, 4.4%/yr) | 0.136% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 4.94% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0700 (0.155%, 5.0%/yr) | 0.155% | 5.0% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.21% realised 24h, HyperLend 4.94% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
