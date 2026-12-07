# Paper book, junior strategies

Marked 2026-12-07T03:53:48Z, 15.46 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.08 | $2.0767 (4.598%, 108.6%/yr) | -6.826% | -161.1% | $45.59 (0.948%) | in range -236040..-234020, 12 ranges, HYPE 61.55 |
| Nest ±20%, own rule | $43.34 | $1.4052 (3.123%, 73.7%/yr) | -3.685% | -87.0% | $45.42 (0.943%) | in range -237970..-233900, 3 ranges, HYPE 61.55 |
| Project X 0.05% ±10%, own rule | $42.51 | $4.4395 (9.865%, 232.9%/yr) | -5.534% | -130.6% | $45.38 (0.851%) | in range -236620..-234600, 11 ranges, HYPE 61.68 |
| Project X 0.05% ±20%, own rule | $44.19 | $2.2859 (5.080%, 119.9%/yr) | -1.811% | -42.7% | $45.38 (0.851%) | in range -237910..-233850, 3 ranges, HYPE 61.68 |
| Project X 0.3% ±10%, own rule | $44.21 | $5.8008 (12.891%, 304.3%/yr) | -1.746% | -41.2% | $45.41 (0.922%) | in range -236520..-234480, 9 ranges, HYPE 61.64 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.9017 (4.226%, 99.8%/yr) | -1.095% | -25.9% | $45.00 (0.000%) | LP fees $1.9442 + funding $0.0690 − hedge fees $0.1115 (141 trades); short 0.2298 vs LP 0.2422 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.7172 (10.483%, 247.5%/yr) | -1.117% | -26.4% | $45.00 (0.000%) | LP fees $4.8991 + funding $0.0803 − hedge fees $0.2622 (213 trades); short 0.1946 vs LP 0.2210 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0038 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1043 (0.232%, 5.5%/yr) | 0.232% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0864 (0.192%, 4.5%/yr) | 0.192% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1051 (0.234%, 5.5%/yr) | 0.234% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.99% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
