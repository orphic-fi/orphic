# Paper book, junior strategies

Marked 2026-12-07T16:45:08Z, 16.00 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.95 | $2.0820 (4.610%, 105.2%/yr) | -9.340% | -213.1% | $44.62 (-1.210%) | in range -236040..-234020, 12 ranges, HYPE 58.94 |
| Nest ±20%, own rule | $42.59 | $1.4230 (3.162%, 72.2%/yr) | -5.358% | -122.3% | $44.45 (-1.218%) | in range -237970..-233900, 3 ranges, HYPE 58.94 |
| Project X 0.05% ±10%, own rule | $41.87 | $4.6063 (10.236%, 233.6%/yr) | -6.945% | -158.5% | $44.31 (-1.530%) | in range -236620..-234600, 11 ranges, HYPE 58.79 |
| Project X 0.05% ±20%, own rule | $43.37 | $2.3492 (5.220%, 119.1%/yr) | -3.626% | -82.7% | $44.31 (-1.530%) | in range -237910..-233850, 3 ranges, HYPE 58.79 |
| Project X 0.3% ±10%, own rule | $43.39 | $5.9305 (13.179%, 300.7%/yr) | -3.573% | -81.5% | $44.31 (-1.539%) | in range -236520..-234480, 9 ranges, HYPE 58.66 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.47 | $1.9529 (4.340%, 99.0%/yr) | -1.167% | -26.6% | $45.00 (0.000%) | LP fees $2.0003 + funding $0.0693 − hedge fees $0.1167 (150 trades); short 0.2940 vs LP 0.3142 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.41 | $4.8204 (10.712%, 244.4%/yr) | -1.303% | -29.7% | $45.00 (0.000%) | LP fees $5.0133 + funding $0.0806 − hedge fees $0.2736 (225 trades); short 0.3200 vs LP 0.3693 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0003 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1077 (0.239%, 5.5%/yr) | 0.239% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0893 (0.199%, 4.5%/yr) | 0.199% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.39% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1088 (0.242%, 5.5%/yr) | 0.242% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 7.39% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
