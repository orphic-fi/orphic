# Paper book, junior strategies

Marked 2026-12-01T17:10:06Z, 10.01 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.73 | $1.5915 (3.524%, 128.4%/yr) | 3.478% | 126.8% | $48.30 (6.951%) | in range -234850..-232840, 5 ranges, HYPE 68.82 |
| Nest ±20%, own rule | $47.46 | $0.8506 (1.890%, 68.9%/yr) | 5.475% | 199.6% | $48.13 (6.956%) | in range -235920..-231850, 2 ranges, HYPE 68.82 |
| Project X 0.05% ±10%, own rule | $47.21 | $2.0211 (4.491%, 163.7%/yr) | 4.911% | 179.0% | $47.98 (6.617%) | in range -234910..-232900, 5 ranges, HYPE 68.67 |
| Project X 0.05% ±20%, own rule | $47.47 | $1.0394 (2.310%, 84.2%/yr) | 5.488% | 200.0% | $47.98 (6.617%) | in range -235870..-231810, 2 ranges, HYPE 68.67 |
| Project X 0.3% ±10%, own rule | $47.55 | $2.4178 (5.373%, 195.8%/yr) | 5.669% | 206.7% | $48.06 (6.791%) | in range -234840..-232800, 5 ranges, HYPE 68.74 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.74 | $0.8371 (1.860%, 67.8%/yr) | -0.567% | -20.7% | $45.00 (0.000%) | LP fees $0.8640 + funding $0.0364 − hedge fees $0.0633 (86 trades); short 0.3085 vs LP 0.3105 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.8950 (4.211%, 153.5%/yr) | -0.104% | -3.8% | $45.00 (0.000%) | LP fees $1.9893 + funding $0.0426 − hedge fees $0.1369 (126 trades); short 0.3281 vs LP 0.3281 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0009 (0.002%, 0.1%/yr) | 0.002% | 0.1% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0529 (0.117%, 4.3%/yr) | 0.117% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0520 (0.116%, 4.2%/yr) | 0.116% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 7.19% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0518 (0.115%, 4.2%/yr) | 0.115% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 6.29% realised 24h, HyperLend 7.19% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
