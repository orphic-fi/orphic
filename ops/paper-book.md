# Paper book, junior strategies

Marked 2026-12-07T20:02:32Z, 16.13 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.55 | $2.0835 (4.613%, 104.4%/yr) | -10.227% | -231.4% | $44.34 (-1.830%) | in range -236040..-234020, 12 ranges, HYPE 58.19 |
| Nest ±20%, own rule | $42.34 | $1.4280 (3.173%, 71.8%/yr) | -5.917% | -133.9% | $44.17 (-1.839%) | in range -237970..-233900, 3 ranges, HYPE 58.19 |
| Project X 0.05% ±10%, own rule | $41.63 | $4.6348 (10.300%, 233.0%/yr) | -7.499% | -169.7% | $44.04 (-2.132%) | in range -236620..-234600, 11 ranges, HYPE 58.06 |
| Project X 0.05% ±20%, own rule | $43.12 | $2.3584 (5.241%, 118.6%/yr) | -4.184% | -94.7% | $44.04 (-2.132%) | in range -237910..-233850, 3 ranges, HYPE 58.06 |
| Project X 0.3% ±10%, own rule | $43.21 | $5.9597 (13.244%, 299.6%/yr) | -3.980% | -90.0% | $44.12 (-1.958%) | in range -236520..-234480, 9 ranges, HYPE 58.15 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.47 | $1.9609 (4.358%, 98.6%/yr) | -1.182% | -26.7% | $45.00 (0.000%) | LP fees $2.0084 + funding $0.0702 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3333 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.42 | $4.8453 (10.767%, 243.6%/yr) | -1.291% | -29.2% | $45.00 (0.000%) | LP fees $5.0390 + funding $0.0817 − hedge fees $0.2754 (226 trades); short 0.3915 vs LP 0.3957 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0038 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1085 (0.241%, 5.5%/yr) | 0.241% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0905 (0.201%, 4.6%/yr) | 0.201% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 6.34% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1100 (0.244%, 5.5%/yr) | 0.244% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 6.34% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
