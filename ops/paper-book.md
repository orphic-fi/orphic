# Paper book, junior strategies

Marked 2026-12-03T04:04:31Z, 11.47 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.37 | $1.7947 (3.974%, 126.5%/yr) | -1.769% | -56.3% | $46.68 (3.362%) | in range -235820..-233800, 7 ranges, HYPE 64.48 |
| Nest ±20%, own rule | $45.65 | $0.9698 (2.155%, 68.6%/yr) | 1.443% | 45.9% | $46.51 (3.362%) | in range -235920..-231850, 2 ranges, HYPE 64.48 |
| Project X 0.05% ±10%, own rule | $45.31 | $2.2336 (4.964%, 158.0%/yr) | 0.697% | 22.2% | $46.54 (3.419%) | in range -235770..-233760, 6 ranges, HYPE 64.80 |
| Project X 0.05% ±20%, own rule | $45.83 | $1.1449 (2.544%, 81.0%/yr) | 1.837% | 58.5% | $46.54 (3.419%) | in range -235870..-231810, 2 ranges, HYPE 64.80 |
| Project X 0.3% ±10%, own rule | $45.68 | $2.6814 (5.959%, 189.7%/yr) | 1.513% | 48.1% | $46.57 (3.495%) | in range -235740..-233640, 6 ranges, HYPE 64.75 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.9239 (2.053%, 65.4%/yr) | -0.491% | -15.6% | $45.00 (0.000%) | LP fees $0.9451 + funding $0.0447 − hedge fees $0.0659 (90 trades); short 0.3970 vs LP 0.3853 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.00 | $2.0963 (4.658%, 148.3%/yr) | -0.007% | -0.2% | $45.00 (0.000%) | LP fees $2.1963 + funding $0.0519 − hedge fees $0.1519 (139 trades); short 0.2819 vs LP 0.2819 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0022 (-0.005%, -0.2%/yr) | -0.005% | -0.2% | $45.00 (0.000%) | Hypercore reports 10.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0730 (0.162%, 5.2%/yr) | 0.162% | 5.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0617 (0.137%, 4.4%/yr) | 0.137% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.96% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0718 (0.159%, 5.1%/yr) | 0.159% | 5.1% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.41% realised 24h, HyperLend 3.96% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
