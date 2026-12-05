# Paper book, junior strategies

Marked 2026-12-05T17:34:09Z, 14.03 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.19 | $2.0508 (4.541%, 118.1%/yr) | -6.596% | -171.6% | $44.68 (-1.065%) | in range -237250..-235240, 10 ranges, HYPE 59.12 |
| Nest ±20%, own rule | $42.56 | $1.3388 (2.975%, 77.4%/yr) | -5.416% | -140.9% | $44.52 (-1.073%) | in range -237970..-233900, 3 ranges, HYPE 59.12 |
| Project X 0.05% ±10%, own rule | $41.37 | $4.0165 (8.926%, 232.2%/yr) | -8.060% | -209.7% | $44.52 (-1.061%) | in range -237380..-235360, 10 ranges, HYPE 59.36 |
| Project X 0.05% ±20%, own rule | $43.27 | $2.0560 (4.569%, 118.9%/yr) | -3.851% | -100.2% | $44.52 (-1.061%) | in range -237910..-233850, 3 ranges, HYPE 59.36 |
| Project X 0.3% ±10%, own rule | $42.99 | $5.2554 (11.679%, 303.8%/yr) | -4.477% | -116.5% | $44.57 (-0.961%) | in range -236520..-234480, 9 ranges, HYPE 59.36 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.57 | $1.7029 (3.784%, 98.4%/yr) | -0.953% | -24.8% | $45.00 (0.000%) | LP fees $1.7405 + funding $0.0614 − hedge fees $0.0990 (123 trades); short 0.3569 vs LP 0.2976 HYPE; lowest margin 29% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.60 | $4.2576 (9.461%, 246.1%/yr) | -0.884% | -23.0% | $45.00 (0.000%) | LP fees $4.4190 + funding $0.0727 − hedge fees $0.2341 (189 trades); short 0.4127 vs LP 0.3287 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0092 (-0.020%, -0.5%/yr) | -0.020% | -0.5% | $45.00 (0.000%) | Hypercore reports 9.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0953 (0.212%, 5.5%/yr) | 0.212% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0768 (0.171%, 4.4%/yr) | 0.171% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 7.98% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0946 (0.210%, 5.5%/yr) | 0.210% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.58% realised 24h, HyperLend 7.98% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
