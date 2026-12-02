# Paper book, junior strategies

Marked 2026-12-02T03:24:02Z, 10.44 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.72 | $1.6674 (3.692%, 129.1%/yr) | 1.230% | 43.0% | $47.43 (5.025%) | in range -234850..-232840, 5 ranges, HYPE 66.49 |
| Nest ±20%, own rule | $46.52 | $0.8907 (1.979%, 69.2%/yr) | 3.388% | 118.5% | $47.26 (5.027%) | in range -235920..-231850, 2 ranges, HYPE 66.49 |
| Project X 0.05% ±10%, own rule | $46.30 | $2.0796 (4.621%, 161.6%/yr) | 2.888% | 101.0% | $47.18 (4.846%) | in range -234910..-232900, 5 ranges, HYPE 66.53 |
| Project X 0.05% ±20%, own rule | $46.58 | $1.0683 (2.374%, 83.0%/yr) | 3.503% | 122.5% | $47.18 (4.846%) | in range -235870..-231810, 2 ranges, HYPE 66.53 |
| Project X 0.3% ±10%, own rule | $46.63 | $2.4740 (5.498%, 192.2%/yr) | 3.623% | 126.7% | $47.29 (5.079%) | in range -234840..-232800, 5 ranges, HYPE 66.67 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8609 (1.913%, 66.9%/yr) | -0.557% | -19.5% | $45.00 (0.000%) | LP fees $0.8862 + funding $0.0391 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3509 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.98 | $1.9395 (4.310%, 150.7%/yr) | -0.053% | -1.8% | $45.00 (0.000%) | LP fees $2.0331 + funding $0.0455 − hedge fees $0.1391 (129 trades); short 0.4011 vs LP 0.4090 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0000 (0.000%, 0.0%/yr) | 0.000% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0574 (0.128%, 4.5%/yr) | 0.128% | 4.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0546 (0.121%, 4.2%/yr) | 0.121% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 4.49% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0561 (0.125%, 4.4%/yr) | 0.125% | 4.4% | $45.00 (0.000%) | in felix, 2 moves; Felix 8.33% realised 24h, HyperLend 4.49% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
