# Paper book, junior strategies

Marked 2026-12-02T15:08:48Z, 10.93 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.96 | $1.7415 (3.856%, 128.8%/yr) | 1.763% | 58.9% | $47.55 (5.288%) | in range -234850..-232840, 5 ranges, HYPE 66.81 |
| Nest ±20%, own rule | $46.70 | $0.9298 (2.066%, 69.0%/yr) | 3.789% | 126.5% | $47.38 (5.290%) | in range -235920..-231850, 2 ranges, HYPE 66.81 |
| Project X 0.05% ±10%, own rule | $46.57 | $2.1426 (4.761%, 159.0%/yr) | 3.498% | 116.8% | $47.34 (5.198%) | in range -234910..-232900, 5 ranges, HYPE 66.95 |
| Project X 0.05% ±20%, own rule | $46.80 | $1.0991 (2.442%, 81.6%/yr) | 3.999% | 133.6% | $47.34 (5.198%) | in range -235870..-231810, 2 ranges, HYPE 66.95 |
| Project X 0.3% ±10%, own rule | $46.87 | $2.5598 (5.688%, 190.0%/yr) | 4.166% | 139.1% | $47.40 (5.333%) | in range -234840..-232800, 5 ranges, HYPE 66.98 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.8873 (1.972%, 65.9%/yr) | -0.499% | -16.7% | $45.00 (0.000%) | LP fees $0.9099 + funding $0.0419 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3429 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.01 | $2.0072 (4.460%, 149.0%/yr) | 0.030% | 1.0% | $45.00 (0.000%) | LP fees $2.0999 + funding $0.0488 − hedge fees $0.1414 (132 trades); short 0.3789 vs LP 0.3973 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0001 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0644 (0.143%, 4.8%/yr) | 0.143% | 4.8% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0578 (0.128%, 4.3%/yr) | 0.128% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 8.04% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0632 (0.140%, 4.7%/yr) | 0.140% | 4.7% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.24% realised 24h, HyperLend 8.04% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
