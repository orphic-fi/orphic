# Paper book, junior strategies

Marked 2026-12-02T20:38:09Z, 11.16 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.11 | $1.7882 (3.959%, 129.5%/yr) | 2.100% | 68.7% | $47.63 (5.457%) | in range -234850..-232840, 5 ranges, HYPE 67.01 |
| Nest ±20%, own rule | $46.82 | $0.9545 (2.121%, 69.4%/yr) | 4.043% | 132.3% | $47.46 (5.460%) | in range -235920..-231850, 2 ranges, HYPE 67.01 |
| Project X 0.05% ±10%, own rule | $46.69 | $2.1842 (4.854%, 158.8%/yr) | 3.760% | 123.0% | $47.40 (5.330%) | in range -234910..-232900, 5 ranges, HYPE 67.11 |
| Project X 0.05% ±20%, own rule | $46.89 | $1.1194 (2.488%, 81.4%/yr) | 4.201% | 137.4% | $47.40 (5.330%) | in range -235870..-231810, 2 ranges, HYPE 67.11 |
| Project X 0.3% ±10%, own rule | $47.08 | $2.6153 (5.812%, 190.1%/yr) | 4.620% | 151.1% | $47.51 (5.579%) | in range -234840..-232800, 5 ranges, HYPE 67.27 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.79 | $0.9044 (2.010%, 65.7%/yr) | -0.463% | -15.2% | $45.00 (0.000%) | LP fees $0.9255 + funding $0.0433 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3400 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.02 | $2.0499 (4.555%, 149.0%/yr) | 0.051% | 1.7% | $45.00 (0.000%) | LP fees $2.1431 + funding $0.0505 − hedge fees $0.1437 (134 trades); short 0.3833 vs LP 0.3859 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0046 (0.010%, 0.3%/yr) | 0.010% | 0.3% | $45.00 (0.000%) | Hypercore reports 11.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0686 (0.152%, 5.0%/yr) | 0.152% | 5.0% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0598 (0.133%, 4.3%/yr) | 0.133% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 6.24% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0673 (0.150%, 4.9%/yr) | 0.150% | 4.9% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.73% realised 24h, HyperLend 6.24% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
