# Paper book, junior strategies

Marked 2026-12-01T13:33:50Z, 9.86 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.03 | $1.5362 (3.401%, 125.9%/yr) | 4.142% | 153.3% | $48.64 (7.701%) | in range -234850..-232840, 5 ranges, HYPE 69.73 |
| Nest ±20%, own rule | $47.78 | $0.8215 (1.825%, 67.6%/yr) | 6.180% | 228.7% | $48.47 (7.707%) | in range -235920..-231850, 2 ranges, HYPE 69.73 |
| Project X 0.05% ±10%, own rule | $47.49 | $1.9395 (4.310%, 159.5%/yr) | 5.542% | 205.1% | $48.34 (7.423%) | in range -234910..-232900, 5 ranges, HYPE 69.65 |
| Project X 0.05% ±20%, own rule | $48.24 | $0.9860 (2.191%, 81.1%/yr) | 7.189% | 266.1% | $48.34 (7.423%) | in range -237510..-233440, 1 range, HYPE 69.65 |
| Project X 0.3% ±10%, own rule | $47.82 | $2.3001 (5.111%, 189.1%/yr) | 6.257% | 231.6% | $48.41 (7.588%) | in range -234840..-232800, 5 ranges, HYPE 69.70 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.8004 (1.779%, 65.8%/yr) | -0.481% | -17.8% | $45.00 (0.000%) | LP fees $0.8217 + funding $0.0356 − hedge fees $0.0568 (82 trades); short 0.1060 vs LP 0.1201 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.90 | $1.8059 (4.013%, 148.5%/yr) | -0.217% | -8.0% | $45.00 (0.000%) | LP fees $1.8976 + funding $0.0416 − hedge fees $0.1333 (122 trades); short 0.2658 vs LP 0.2911 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0001 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0509 (0.113%, 4.2%/yr) | 0.113% | 4.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0507 (0.113%, 4.2%/yr) | 0.113% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.80% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0505 (0.112%, 4.2%/yr) | 0.112% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 5.31% realised 24h, HyperLend 5.80% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
