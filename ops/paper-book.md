# Paper book, junior strategies

Marked 2026-12-02T20:22:50Z, 11.15 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.17 | $1.7869 (3.957%, 129.6%/yr) | 2.219% | 72.7% | $47.67 (5.549%) | in range -234850..-232840, 5 ranges, HYPE 67.12 |
| Nest ±20%, own rule | $46.87 | $0.9538 (2.120%, 69.4%/yr) | 4.149% | 135.9% | $47.50 (5.552%) | in range -235920..-231850, 2 ranges, HYPE 67.12 |
| Project X 0.05% ±10%, own rule | $46.76 | $2.1834 (4.852%, 158.9%/yr) | 3.911% | 128.1% | $47.45 (5.450%) | in range -234910..-232900, 5 ranges, HYPE 67.26 |
| Project X 0.05% ±20%, own rule | $46.95 | $1.1190 (2.487%, 81.4%/yr) | 4.343% | 142.2% | $47.45 (5.450%) | in range -235870..-231810, 2 ranges, HYPE 67.26 |
| Project X 0.3% ±10%, own rule | $47.09 | $2.6151 (5.811%, 190.3%/yr) | 4.643% | 152.0% | $47.52 (5.596%) | in range -234840..-232800, 5 ranges, HYPE 67.29 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.79 | $0.9041 (2.009%, 65.8%/yr) | -0.467% | -15.3% | $45.00 (0.000%) | LP fees $0.9252 + funding $0.0433 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3373 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.02 | $2.0497 (4.555%, 149.1%/yr) | 0.051% | 1.7% | $45.00 (0.000%) | LP fees $2.1430 + funding $0.0505 − hedge fees $0.1437 (134 trades); short 0.3833 vs LP 0.3851 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0045 (0.010%, 0.3%/yr) | 0.010% | 0.3% | $45.00 (0.000%) | Hypercore reports 11.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0684 (0.152%, 5.0%/yr) | 0.152% | 5.0% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0598 (0.133%, 4.3%/yr) | 0.133% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 6.24% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0671 (0.149%, 4.9%/yr) | 0.149% | 4.9% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.63% realised 24h, HyperLend 6.24% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
