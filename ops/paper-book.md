# Paper book, junior strategies

Marked 2026-12-07T01:06:34Z, 15.34 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.78 | $2.0750 (4.594%, 109.3%/yr) | -7.492% | -178.2% | $45.32 (0.342%) | in range -236040..-234020, 12 ranges, HYPE 60.82 |
| Nest ±20%, own rule | $43.14 | $1.3998 (3.111%, 74.0%/yr) | -4.136% | -98.4% | $45.15 (0.336%) | in range -237970..-233900, 3 ranges, HYPE 60.82 |
| Project X 0.05% ±10%, own rule | $42.31 | $4.3984 (9.774%, 232.5%/yr) | -5.981% | -142.3% | $45.11 (0.246%) | in range -236620..-234600, 11 ranges, HYPE 60.95 |
| Project X 0.05% ±20%, own rule | $43.96 | $2.2603 (5.023%, 119.5%/yr) | -2.317% | -55.1% | $45.11 (0.246%) | in range -237910..-233850, 3 ranges, HYPE 60.95 |
| Project X 0.3% ±10%, own rule | $43.98 | $5.7387 (12.753%, 303.4%/yr) | -2.256% | -53.7% | $45.17 (0.379%) | in range -236520..-234480, 9 ranges, HYPE 60.98 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8792 (4.176%, 99.3%/yr) | -1.109% | -26.4% | $45.00 (0.000%) | LP fees $1.9215 + funding $0.0686 − hedge fees $0.1109 (140 trades); short 0.2509 vs LP 0.2598 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $4.6632 (10.363%, 246.5%/yr) | -1.187% | -28.2% | $45.00 (0.000%) | LP fees $4.8445 + funding $0.0799 − hedge fees $0.2612 (212 trades); short 0.2294 vs LP 0.2521 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0051 (-0.011%, -0.3%/yr) | -0.011% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1036 (0.230%, 5.5%/yr) | 0.230% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0859 (0.191%, 4.5%/yr) | 0.191% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1044 (0.232%, 5.5%/yr) | 0.232% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.00% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
