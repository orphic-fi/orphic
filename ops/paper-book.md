# Paper book, junior strategies

Marked 2026-12-02T13:23:52Z, 10.86 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.85 | $1.7309 (3.832%, 128.8%/yr) | 1.520% | 51.1% | $47.48 (5.129%) | in range -234850..-232840, 5 ranges, HYPE 66.61 |
| Nest ±20%, own rule | $46.61 | $0.9242 (2.054%, 69.1%/yr) | 3.587% | 120.6% | $47.31 (5.131%) | in range -235920..-231850, 2 ranges, HYPE 66.61 |
| Project X 0.05% ±10%, own rule | $46.48 | $2.1241 (4.720%, 158.7%/yr) | 3.299% | 110.9% | $47.29 (5.078%) | in range -234910..-232900, 5 ranges, HYPE 66.81 |
| Project X 0.05% ±20%, own rule | $46.73 | $1.0901 (2.422%, 81.4%/yr) | 3.835% | 128.9% | $47.29 (5.078%) | in range -235870..-231810, 2 ranges, HYPE 66.81 |
| Project X 0.3% ±10%, own rule | $46.71 | $2.5336 (5.630%, 189.3%/yr) | 3.800% | 127.8% | $47.30 (5.111%) | in range -234840..-232800, 5 ranges, HYPE 66.71 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.77 | $0.8798 (1.955%, 65.7%/yr) | -0.515% | -17.3% | $45.00 (0.000%) | LP fees $0.9029 + funding $0.0413 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3457 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.00 | $1.9868 (4.415%, 148.4%/yr) | 0.007% | 0.2% | $45.00 (0.000%) | LP fees $2.0795 + funding $0.0481 − hedge fees $0.1408 (131 trades); short 0.4005 vs LP 0.4079 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0003 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0635 (0.141%, 4.7%/yr) | 0.141% | 4.7% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0572 (0.127%, 4.3%/yr) | 0.127% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.24% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0622 (0.138%, 4.6%/yr) | 0.138% | 4.6% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.24% realised 24h, HyperLend 5.24% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
