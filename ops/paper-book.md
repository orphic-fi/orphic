# Paper book, junior strategies

Marked 2026-12-01T14:20:43Z, 9.90 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.29 | $1.5539 (3.441%, 126.9%/yr) | 4.715% | 173.9% | $48.89 (8.257%) | in range -234850..-232840, 5 ranges, HYPE 70.40 |
| Nest ±20%, own rule | $48.03 | $0.8308 (1.846%, 68.1%/yr) | 6.744% | 248.8% | $48.72 (8.263%) | in range -235920..-231850, 2 ranges, HYPE 70.40 |
| Project X 0.05% ±10%, own rule | $47.77 | $1.9691 (4.376%, 161.4%/yr) | 6.151% | 226.9% | $48.61 (8.028%) | in range -234910..-232900, 5 ranges, HYPE 70.39 |
| Project X 0.05% ±20%, own rule | $48.10 | $1.0137 (2.253%, 83.1%/yr) | 6.887% | 254.0% | $48.61 (8.028%) | in range -235870..-231810, 2 ranges, HYPE 70.39 |
| Project X 0.3% ±10%, own rule | $48.05 | $2.3498 (5.222%, 192.6%/yr) | 6.778% | 250.0% | $48.60 (8.010%) | in range -234840..-232800, 5 ranges, HYPE 70.22 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8180 (1.818%, 67.1%/yr) | -0.561% | -20.7% | $45.00 (0.000%) | LP fees $0.8442 + funding $0.0357 − hedge fees $0.0618 (84 trades); short 0.2610 vs LP 0.2795 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.92 | $1.8438 (4.097%, 151.1%/yr) | -0.167% | -6.2% | $45.00 (0.000%) | LP fees $1.9363 + funding $0.0418 − hedge fees $0.1343 (123 trades); short 0.2988 vs LP 0.2725 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0003 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0513 (0.114%, 4.2%/yr) | 0.114% | 4.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0510 (0.113%, 4.2%/yr) | 0.113% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 6.72% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0508 (0.113%, 4.2%/yr) | 0.113% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 5.51% realised 24h, HyperLend 6.72% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
