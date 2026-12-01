# Paper book, junior strategies

Marked 2026-12-01T20:12:57Z, 10.14 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.68 | $1.6238 (3.595%, 129.4%/yr) | 3.354% | 120.7% | $48.22 (6.775%) | in range -234850..-232840, 5 ranges, HYPE 68.61 |
| Nest ±20%, own rule | $47.40 | $0.8677 (1.928%, 69.4%/yr) | 5.326% | 191.7% | $48.05 (6.779%) | in range -235920..-231850, 2 ranges, HYPE 68.61 |
| Project X 0.05% ±10%, own rule | $47.21 | $2.0408 (4.535%, 163.2%/yr) | 4.914% | 176.9% | $47.96 (6.580%) | in range -234910..-232900, 5 ranges, HYPE 68.63 |
| Project X 0.05% ±20%, own rule | $47.46 | $1.0490 (2.331%, 83.9%/yr) | 5.468% | 196.8% | $47.96 (6.580%) | in range -235870..-231810, 2 ranges, HYPE 68.63 |
| Project X 0.3% ±10%, own rule | $47.59 | $2.4382 (5.418%, 195.0%/yr) | 5.745% | 206.8% | $48.07 (6.818%) | in range -234840..-232800, 5 ranges, HYPE 68.77 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8453 (1.878%, 67.6%/yr) | -0.549% | -19.8% | $45.00 (0.000%) | LP fees $0.8714 + funding $0.0372 − hedge fees $0.0633 (86 trades); short 0.3085 vs LP 0.3113 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.97 | $1.9117 (4.248%, 152.9%/yr) | -0.066% | -2.4% | $45.00 (0.000%) | LP fees $2.0052 + funding $0.0434 − hedge fees $0.1369 (126 trades); short 0.3281 vs LP 0.3270 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0004 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0540 (0.120%, 4.3%/yr) | 0.120% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0530 (0.118%, 4.2%/yr) | 0.118% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 6.60% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0527 (0.117%, 4.2%/yr) | 0.117% | 4.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.74% realised 24h, HyperLend 6.60% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
