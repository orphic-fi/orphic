# Paper book, junior strategies

Marked 2026-12-03T04:35:11Z, 11.49 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.33 | $1.7968 (3.978%, 126.4%/yr) | -1.853% | -58.9% | $46.63 (3.255%) | in range -235820..-233800, 7 ranges, HYPE 64.35 |
| Nest ±20%, own rule | $45.58 | $0.9709 (2.157%, 68.5%/yr) | 1.300% | 41.3% | $46.46 (3.254%) | in range -235920..-231850, 2 ranges, HYPE 64.35 |
| Project X 0.05% ±10%, own rule | $45.26 | $2.2384 (4.974%, 158.0%/yr) | 0.567% | 18.0% | $46.47 (3.256%) | in range -235770..-233760, 6 ranges, HYPE 64.60 |
| Project X 0.05% ±20%, own rule | $45.73 | $1.1470 (2.549%, 81.0%/yr) | 1.622% | 51.5% | $46.47 (3.256%) | in range -235870..-231810, 2 ranges, HYPE 64.60 |
| Project X 0.3% ±10%, own rule | $45.66 | $2.6848 (5.966%, 189.5%/yr) | 1.470% | 46.7% | $46.55 (3.441%) | in range -235740..-233640, 6 ranges, HYPE 64.68 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.9256 (2.057%, 65.3%/yr) | -0.483% | -15.3% | $45.00 (0.000%) | LP fees $0.9468 + funding $0.0447 − hedge fees $0.0659 (90 trades); short 0.3970 vs LP 0.3893 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.00 | $2.0991 (4.665%, 148.2%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | LP fees $2.1991 + funding $0.0519 − hedge fees $0.1519 (139 trades); short 0.2819 vs LP 0.2847 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0022 (-0.005%, -0.2%/yr) | -0.005% | -0.2% | $45.00 (0.000%) | Hypercore reports 10.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0733 (0.163%, 5.2%/yr) | 0.163% | 5.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0618 (0.137%, 4.4%/yr) | 0.137% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.96% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0721 (0.160%, 5.1%/yr) | 0.160% | 5.1% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.31% realised 24h, HyperLend 3.96% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
