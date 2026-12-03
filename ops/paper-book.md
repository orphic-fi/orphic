# Paper book, junior strategies

Marked 2026-12-03T05:18:51Z, 11.52 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.68 | $1.8005 (3.987%, 126.3%/yr) | -3.287% | -104.1% | $45.96 (1.755%) | in range -235820..-233800, 7 ranges, HYPE 62.53 |
| Nest ±20%, own rule | $44.63 | $0.9728 (2.162%, 68.5%/yr) | -0.823% | -26.1% | $45.79 (1.752%) | in range -235920..-231850, 2 ranges, HYPE 62.53 |
| Project X 0.05% ±10%, own rule | $44.56 | $2.2492 (4.998%, 158.4%/yr) | -0.976% | -30.9% | $45.77 (1.711%) | in range -235770..-233760, 6 ranges, HYPE 62.72 |
| Project X 0.05% ±20%, own rule | $44.74 | $1.1505 (2.557%, 81.0%/yr) | -0.577% | -18.3% | $45.77 (1.711%) | in range -235870..-231810, 2 ranges, HYPE 62.72 |
| Project X 0.3% ±10%, own rule | $44.95 | $2.7079 (6.018%, 190.7%/yr) | -0.106% | -3.4% | $45.86 (1.906%) | in range -235740..-233640, 6 ranges, HYPE 62.83 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.77 | $0.9286 (2.064%, 65.4%/yr) | -0.520% | -16.5% | $45.00 (0.000%) | LP fees $0.9495 + funding $0.0450 − hedge fees $0.0659 (90 trades); short 0.3970 vs LP 0.4278 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.98 | $2.1173 (4.705%, 149.1%/yr) | -0.049% | -1.6% | $45.00 (0.000%) | LP fees $2.2181 + funding $0.0521 − hedge fees $0.1529 (140 trades); short 0.3169 vs LP 0.3652 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0021 (-0.005%, -0.1%/yr) | -0.005% | -0.1% | $45.00 (0.000%) | Hypercore reports 10.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0737 (0.164%, 5.2%/yr) | 0.164% | 5.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0619 (0.138%, 4.4%/yr) | 0.138% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0725 (0.161%, 5.1%/yr) | 0.161% | 5.1% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.07% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
