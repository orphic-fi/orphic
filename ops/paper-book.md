# Paper book, junior strategies

Marked 2026-12-06T22:49:06Z, 15.25 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.17 | $2.0744 (4.593%, 109.9%/yr) | -6.636% | -158.8% | $45.70 (1.177%) | in range -236040..-234020, 12 ranges, HYPE 61.83 |
| Nest ±20%, own rule | $43.40 | $1.3976 (3.106%, 74.3%/yr) | -3.545% | -84.8% | $45.53 (1.172%) | in range -237970..-233900, 3 ranges, HYPE 61.83 |
| Project X 0.05% ±10%, own rule | $42.50 | $4.3806 (9.735%, 233.0%/yr) | -5.549% | -132.8% | $45.48 (1.076%) | in range -236620..-234600, 11 ranges, HYPE 61.95 |
| Project X 0.05% ±20%, own rule | $44.23 | $2.2584 (5.019%, 120.1%/yr) | -1.714% | -41.0% | $45.48 (1.076%) | in range -237910..-233850, 3 ranges, HYPE 61.95 |
| Project X 0.3% ±10%, own rule | $44.24 | $5.7269 (12.727%, 304.6%/yr) | -1.685% | -40.3% | $45.58 (1.293%) | in range -236520..-234480, 9 ranges, HYPE 62.09 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8781 (4.174%, 99.9%/yr) | -1.115% | -26.7% | $45.00 (0.000%) | LP fees $1.9199 + funding $0.0681 − hedge fees $0.1098 (138 trades); short 0.2103 vs LP 0.2356 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.49 | $4.6560 (10.347%, 247.7%/yr) | -1.134% | -27.1% | $45.00 (0.000%) | LP fees $4.8341 + funding $0.0795 − hedge fees $0.2576 (209 trades); short 0.1511 vs LP 0.1992 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0050 (-0.011%, -0.3%/yr) | -0.011% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1030 (0.229%, 5.5%/yr) | 0.229% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0855 (0.190%, 4.5%/yr) | 0.190% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1038 (0.231%, 5.5%/yr) | 0.231% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.96% realised 24h, HyperLend 3.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
