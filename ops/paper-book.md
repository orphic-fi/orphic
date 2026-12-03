# Paper book, junior strategies

Marked 2026-12-03T04:19:51Z, 11.48 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.33 | $1.7957 (3.976%, 126.4%/yr) | -1.856% | -59.0% | $46.63 (3.254%) | in range -235820..-233800, 7 ranges, HYPE 64.35 |
| Nest ±20%, own rule | $45.58 | $0.9703 (2.156%, 68.6%/yr) | 1.297% | 41.2% | $46.46 (3.253%) | in range -235920..-231850, 2 ranges, HYPE 64.35 |
| Project X 0.05% ±10%, own rule | $45.25 | $2.2364 (4.970%, 158.0%/yr) | 0.558% | 17.7% | $46.46 (3.251%) | in range -235770..-233760, 6 ranges, HYPE 64.59 |
| Project X 0.05% ±20%, own rule | $45.73 | $1.1461 (2.547%, 81.0%/yr) | 1.612% | 51.3% | $46.46 (3.251%) | in range -235870..-231810, 2 ranges, HYPE 64.59 |
| Project X 0.3% ±10%, own rule | $45.69 | $2.6834 (5.963%, 189.6%/yr) | 1.522% | 48.4% | $46.58 (3.501%) | in range -235740..-233640, 6 ranges, HYPE 64.76 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.9248 (2.055%, 65.4%/yr) | -0.484% | -15.4% | $45.00 (0.000%) | LP fees $0.9460 + funding $0.0447 − hedge fees $0.0659 (90 trades); short 0.3970 vs LP 0.3894 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.00 | $2.0979 (4.662%, 148.3%/yr) | -0.003% | -0.1% | $45.00 (0.000%) | LP fees $2.1979 + funding $0.0519 − hedge fees $0.1519 (139 trades); short 0.2819 vs LP 0.2816 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0022 (-0.005%, -0.2%/yr) | -0.005% | -0.2% | $45.00 (0.000%) | Hypercore reports 10.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0732 (0.163%, 5.2%/yr) | 0.163% | 5.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0617 (0.137%, 4.4%/yr) | 0.137% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.96% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0719 (0.160%, 5.1%/yr) | 0.160% | 5.1% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.41% realised 24h, HyperLend 3.96% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
