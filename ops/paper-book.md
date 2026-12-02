# Paper book, junior strategies

Marked 2026-12-02T08:37:46Z, 10.66 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.89 | $1.7175 (3.803%, 130.2%/yr) | 1.612% | 55.2% | $47.52 (5.217%) | in range -234850..-232840, 5 ranges, HYPE 66.72 |
| Nest ±20%, own rule | $46.65 | $0.9172 (2.038%, 69.8%/yr) | 3.677% | 125.9% | $47.35 (5.219%) | in range -235920..-231850, 2 ranges, HYPE 66.72 |
| Project X 0.05% ±10%, own rule | $46.60 | $2.1069 (4.682%, 160.3%/yr) | 3.551% | 121.6% | $47.39 (5.301%) | in range -234910..-232900, 5 ranges, HYPE 67.08 |
| Project X 0.05% ±20%, own rule | $46.84 | $1.0816 (2.404%, 82.3%/yr) | 4.083% | 139.8% | $47.39 (5.301%) | in range -235870..-231810, 2 ranges, HYPE 67.08 |
| Project X 0.3% ±10%, own rule | $46.90 | $2.5123 (5.583%, 191.2%/yr) | 4.219% | 144.5% | $47.45 (5.450%) | in range -234840..-232800, 5 ranges, HYPE 67.12 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.76 | $0.8725 (1.939%, 66.4%/yr) | -0.533% | -18.3% | $45.00 (0.000%) | LP fees $0.8964 + funding $0.0405 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3405 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.01 | $1.9710 (4.380%, 150.0%/yr) | 0.015% | 0.5% | $45.00 (0.000%) | LP fees $2.0629 + funding $0.0472 − hedge fees $0.1391 (129 trades); short 0.4011 vs LP 0.3915 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0002 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0610 (0.136%, 4.6%/yr) | 0.136% | 4.6% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0559 (0.124%, 4.3%/yr) | 0.124% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0598 (0.133%, 4.6%/yr) | 0.133% | 4.6% | $45.00 (0.000%) | in felix, 2 moves; Felix 9.80% realised 24h, HyperLend 5.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
