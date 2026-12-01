# Paper book, junior strategies

Marked 2026-12-01T22:14:49Z, 10.22 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.39 | $1.6359 (3.622%, 129.3%/yr) | 2.724% | 97.2% | $47.97 (6.217%) | in range -234850..-232840, 5 ranges, HYPE 67.93 |
| Nest ±20%, own rule | $47.13 | $0.8741 (1.942%, 69.3%/yr) | 4.733% | 168.9% | $47.80 (6.221%) | in range -235920..-231850, 2 ranges, HYPE 67.93 |
| Project X 0.05% ±10%, own rule | $46.91 | $2.0525 (4.561%, 162.8%/yr) | 4.235% | 151.2% | $47.68 (5.954%) | in range -234910..-232900, 5 ranges, HYPE 67.87 |
| Project X 0.05% ±20%, own rule | $47.15 | $1.0548 (2.344%, 83.7%/yr) | 4.784% | 170.8% | $47.68 (5.954%) | in range -235870..-231810, 2 ranges, HYPE 67.87 |
| Project X 0.3% ±10%, own rule | $47.24 | $2.4462 (5.436%, 194.0%/yr) | 4.972% | 177.5% | $47.77 (6.147%) | in range -234840..-232800, 5 ranges, HYPE 67.96 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8503 (1.889%, 67.4%/yr) | -0.554% | -19.8% | $45.00 (0.000%) | LP fees $0.8758 + funding $0.0377 − hedge fees $0.0633 (86 trades); short 0.3085 vs LP 0.3254 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.97 | $1.9179 (4.262%, 152.1%/yr) | -0.065% | -2.3% | $45.00 (0.000%) | LP fees $2.0114 + funding $0.0440 − hedge fees $0.1374 (127 trades); short 0.3468 vs LP 0.3581 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0001 (0.000%, 0.0%/yr) | 0.000% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0546 (0.121%, 4.3%/yr) | 0.121% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0535 (0.119%, 4.2%/yr) | 0.119% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0533 (0.119%, 4.2%/yr) | 0.119% | 4.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.87% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
