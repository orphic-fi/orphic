# Paper book, junior strategies

Marked 2026-12-06T22:18:20Z, 15.23 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.46 | $2.0743 (4.593%, 110.1%/yr) | -5.978% | -143.3% | $46.03 (1.913%) | in range -236040..-234020, 12 ranges, HYPE 62.72 |
| Nest ±20%, own rule | $43.62 | $1.3972 (3.105%, 74.4%/yr) | -3.070% | -73.6% | $45.86 (1.910%) | in range -237970..-233900, 3 ranges, HYPE 62.72 |
| Project X 0.05% ±10%, own rule | $42.65 | $4.3782 (9.729%, 233.2%/yr) | -5.223% | -125.2% | $45.83 (1.851%) | in range -236620..-234600, 11 ranges, HYPE 62.89 |
| Project X 0.05% ±20%, own rule | $44.46 | $2.2637 (5.031%, 120.6%/yr) | -1.189% | -28.5% | $45.83 (1.851%) | in range -237910..-233850, 3 ranges, HYPE 62.89 |
| Project X 0.3% ±10%, own rule | $44.41 | $5.7294 (12.732%, 305.2%/yr) | -1.307% | -31.3% | $45.91 (2.023%) | in range -236520..-234480, 9 ranges, HYPE 62.97 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.8829 (4.184%, 100.3%/yr) | -1.090% | -26.1% | $45.00 (0.000%) | LP fees $1.9246 + funding $0.0681 − hedge fees $0.1098 (138 trades); short 0.2103 vs LP 0.2135 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.51 | $4.6582 (10.351%, 248.1%/yr) | -1.097% | -26.3% | $45.00 (0.000%) | LP fees $4.8363 + funding $0.0795 − hedge fees $0.2576 (209 trades); short 0.1511 vs LP 0.1580 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0051 (-0.011%, -0.3%/yr) | -0.011% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1029 (0.229%, 5.5%/yr) | 0.229% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0853 (0.190%, 4.5%/yr) | 0.190% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1037 (0.230%, 5.5%/yr) | 0.230% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.96% realised 24h, HyperLend 3.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
