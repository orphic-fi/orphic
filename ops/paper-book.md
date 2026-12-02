# Paper book, junior strategies

Marked 2026-12-02T13:08:32Z, 10.85 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.71 | $1.7294 (3.829%, 128.9%/yr) | 1.204% | 40.5% | $47.38 (4.907%) | in range -234850..-232840, 5 ranges, HYPE 66.35 |
| Nest ±20%, own rule | $46.49 | $0.9234 (2.052%, 69.1%/yr) | 3.317% | 111.6% | $47.21 (4.908%) | in range -235920..-231850, 2 ranges, HYPE 66.35 |
| Project X 0.05% ±10%, own rule | $46.35 | $2.1221 (4.716%, 158.7%/yr) | 3.003% | 101.0% | $47.19 (4.860%) | in range -234910..-232900, 5 ranges, HYPE 66.54 |
| Project X 0.05% ±20%, own rule | $46.61 | $1.0891 (2.420%, 81.5%/yr) | 3.567% | 120.0% | $47.19 (4.860%) | in range -235870..-231810, 2 ranges, HYPE 66.54 |
| Project X 0.3% ±10%, own rule | $46.68 | $2.5329 (5.629%, 189.4%/yr) | 3.744% | 126.0% | $47.28 (5.072%) | in range -234840..-232800, 5 ranges, HYPE 66.66 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.77 | $0.8790 (1.953%, 65.7%/yr) | -0.517% | -17.4% | $45.00 (0.000%) | LP fees $0.9022 + funding $0.0413 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3507 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.00 | $1.9862 (4.414%, 148.5%/yr) | 0.005% | 0.2% | $45.00 (0.000%) | LP fees $2.0789 + funding $0.0481 − hedge fees $0.1408 (131 trades); short 0.4005 vs LP 0.4097 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0002 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0634 (0.141%, 4.7%/yr) | 0.141% | 4.7% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0572 (0.127%, 4.3%/yr) | 0.127% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.24% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0621 (0.138%, 4.6%/yr) | 0.138% | 4.6% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.24% realised 24h, HyperLend 5.24% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
