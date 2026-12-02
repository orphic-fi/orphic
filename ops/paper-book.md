# Paper book, junior strategies

Marked 2026-12-02T05:23:40Z, 10.52 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.91 | $1.6848 (3.730%, 129.4%/yr) | 1.657% | 57.5% | $47.56 (5.305%) | in range -234850..-232840, 5 ranges, HYPE 66.83 |
| Nest ±20%, own rule | $46.68 | $0.8999 (2.000%, 69.4%/yr) | 3.743% | 129.8% | $47.39 (5.307%) | in range -235920..-231850, 2 ranges, HYPE 66.83 |
| Project X 0.05% ±10%, own rule | $46.57 | $2.0919 (4.649%, 161.2%/yr) | 3.499% | 121.4% | $47.38 (5.286%) | in range -234910..-232900, 5 ranges, HYPE 67.06 |
| Project X 0.05% ±20%, own rule | $46.82 | $1.0743 (2.387%, 82.8%/yr) | 4.049% | 140.4% | $47.38 (5.286%) | in range -235870..-231810, 2 ranges, HYPE 67.06 |
| Project X 0.3% ±10%, own rule | $46.93 | $2.4903 (5.534%, 192.0%/yr) | 4.294% | 148.9% | $47.49 (5.542%) | in range -234840..-232800, 5 ranges, HYPE 67.23 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8660 (1.924%, 66.8%/yr) | -0.548% | -19.0% | $45.00 (0.000%) | LP fees $0.8908 + funding $0.0397 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3408 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.99 | $1.9529 (4.340%, 150.5%/yr) | -0.029% | -1.0% | $45.00 (0.000%) | LP fees $2.0457 + funding $0.0462 − hedge fees $0.1391 (129 trades); short 0.4011 vs LP 0.3869 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0005 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0589 (0.131%, 4.5%/yr) | 0.131% | 4.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0550 (0.122%, 4.2%/yr) | 0.122% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.09% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0577 (0.128%, 4.4%/yr) | 0.128% | 4.4% | $45.00 (0.000%) | in felix, 2 moves; Felix 9.25% realised 24h, HyperLend 5.09% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
