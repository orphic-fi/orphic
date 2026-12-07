# Paper book, junior strategies

Marked 2026-12-07T19:16:19Z, 16.10 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.66 | $2.0833 (4.613%, 104.6%/yr) | -9.978% | -226.2% | $44.41 (-1.663%) | in range -236040..-234020, 12 ranges, HYPE 58.39 |
| Nest ±20%, own rule | $42.41 | $1.4275 (3.172%, 71.9%/yr) | -5.762% | -130.6% | $44.25 (-1.672%) | in range -237970..-233900, 3 ranges, HYPE 58.39 |
| Project X 0.05% ±10%, own rule | $41.71 | $4.6316 (10.293%, 233.3%/yr) | -7.310% | -165.7% | $44.12 (-1.948%) | in range -236620..-234600, 11 ranges, HYPE 58.29 |
| Project X 0.05% ±20%, own rule | $43.20 | $2.3583 (5.241%, 118.8%/yr) | -4.004% | -90.8% | $44.12 (-1.948%) | in range -237910..-233850, 3 ranges, HYPE 58.29 |
| Project X 0.3% ±10%, own rule | $43.26 | $5.9603 (13.245%, 300.3%/yr) | -3.875% | -87.8% | $44.16 (-1.868%) | in range -236520..-234480, 9 ranges, HYPE 58.26 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.47 | $1.9606 (4.357%, 98.8%/yr) | -1.188% | -26.9% | $45.00 (0.000%) | LP fees $2.0084 + funding $0.0699 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3274 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.42 | $4.8455 (10.768%, 244.1%/yr) | -1.293% | -29.3% | $45.00 (0.000%) | LP fees $5.0395 + funding $0.0814 − hedge fees $0.2754 (226 trades); short 0.3915 vs LP 0.3901 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0041 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1083 (0.241%, 5.5%/yr) | 0.241% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0901 (0.200%, 4.5%/yr) | 0.200% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.07% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1095 (0.243%, 5.5%/yr) | 0.243% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 7.07% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
