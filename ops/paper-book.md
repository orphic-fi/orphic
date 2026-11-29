# Paper book, junior strategies

Marked 2026-11-29T19:34:50Z, 8.11 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.66 | $0.8335 (1.846%, 83.0%/yr) | 1.099% | 49.5% | $47.20 (4.512%) | in range -235650..-233640, 4 ranges, HYPE 65.87 |
| Nest ±20%, own rule | $47.06 | $0.4472 (0.994%, 44.7%/yr) | 4.587% | 206.4% | $47.03 (4.513%) | in range -237550..-233480, 1 range, HYPE 65.87 |
| Project X 0.05% ±10%, own rule | $46.36 | $1.5435 (3.430%, 154.3%/yr) | 3.013% | 135.5% | $46.88 (4.177%) | in range -235680..-233660, 4 ranges, HYPE 65.72 |
| Project X 0.05% ±20%, own rule | $47.30 | $0.7729 (1.717%, 77.3%/yr) | 5.104% | 229.6% | $46.88 (4.177%) | in range -237510..-233440, 1 range, HYPE 65.72 |
| Project X 0.3% ±10%, own rule | $46.56 | $1.7484 (3.885%, 174.8%/yr) | 3.476% | 156.4% | $46.94 (4.321%) | in range -235620..-233580, 4 ranges, HYPE 65.75 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.91 | $0.6316 (1.403%, 63.1%/yr) | -0.204% | -9.2% | $45.00 (0.000%) | LP fees $0.6440 + funding $0.0309 − hedge fees $0.0434 (59 trades); short 0.1941 vs LP 0.1994 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.3782 (3.063%, 137.8%/yr) | -0.102% | -4.6% | $45.00 (0.000%) | LP fees $1.4470 + funding $0.0356 − hedge fees $0.1044 (96 trades); short 0.2498 vs LP 0.2644 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0003 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 13.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0408 (0.091%, 4.1%/yr) | 0.091% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0418 (0.093%, 4.2%/yr) | 0.093% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.89% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0416 (0.092%, 4.2%/yr) | 0.092% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.08% realised 24h, HyperLend 3.89% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
