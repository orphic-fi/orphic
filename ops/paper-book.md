# Paper book, junior strategies

Marked 2026-12-01T22:30:13Z, 10.24 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.37 | $1.6387 (3.628%, 129.4%/yr) | 2.674% | 95.4% | $47.95 (6.171%) | in range -234850..-232840, 5 ranges, HYPE 67.88 |
| Nest ±20%, own rule | $47.11 | $0.8756 (1.946%, 69.4%/yr) | 4.685% | 167.1% | $47.78 (6.175%) | in range -235920..-231850, 2 ranges, HYPE 67.88 |
| Project X 0.05% ±10%, own rule | $46.87 | $2.0535 (4.563%, 162.7%/yr) | 4.149% | 148.0% | $47.65 (5.880%) | in range -234910..-232900, 5 ranges, HYPE 67.78 |
| Project X 0.05% ±20%, own rule | $47.12 | $1.0554 (2.345%, 83.6%/yr) | 4.701% | 167.6% | $47.65 (5.880%) | in range -235870..-231810, 2 ranges, HYPE 67.78 |
| Project X 0.3% ±10%, own rule | $47.23 | $2.4463 (5.436%, 193.9%/yr) | 4.962% | 176.9% | $47.76 (6.139%) | in range -234840..-232800, 5 ranges, HYPE 67.95 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8507 (1.890%, 67.4%/yr) | -0.556% | -19.8% | $45.00 (0.000%) | LP fees $0.8762 + funding $0.0377 − hedge fees $0.0633 (86 trades); short 0.3085 vs LP 0.3271 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.97 | $1.9180 (4.262%, 152.0%/yr) | -0.065% | -2.3% | $45.00 (0.000%) | LP fees $2.0115 + funding $0.0440 − hedge fees $0.1374 (127 trades); short 0.3468 vs LP 0.3585 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0001 (0.000%, 0.0%/yr) | 0.000% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0547 (0.122%, 4.3%/yr) | 0.122% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0536 (0.119%, 4.2%/yr) | 0.119% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.92% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0535 (0.119%, 4.2%/yr) | 0.119% | 4.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.97% realised 24h, HyperLend 3.92% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
