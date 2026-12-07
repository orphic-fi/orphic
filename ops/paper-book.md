# Paper book, junior strategies

Marked 2026-12-07T20:33:40Z, 16.15 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.14 | $2.0842 (4.615%, 104.3%/yr) | -11.125% | -251.3% | $44.08 (-2.403%) | in range -236890..-234870, 13 ranges, HYPE 57.50 |
| Nest ±20%, own rule | $42.09 | $1.4306 (3.179%, 71.8%/yr) | -6.472% | -146.2% | $43.91 (-2.413%) | in range -237970..-233900, 3 ranges, HYPE 57.50 |
| Project X 0.05% ±10%, own rule | $41.35 | $4.6387 (10.308%, 232.9%/yr) | -8.108% | -183.2% | $43.80 (-2.676%) | in range -236620..-234600, 11 ranges, HYPE 57.40 |
| Project X 0.05% ±20%, own rule | $42.87 | $2.3557 (5.235%, 118.3%/yr) | -4.742% | -107.1% | $43.80 (-2.676%) | in range -237910..-233850, 3 ranges, HYPE 57.40 |
| Project X 0.3% ±10%, own rule | $42.92 | $5.9563 (13.236%, 299.1%/yr) | -4.620% | -104.4% | $43.89 (-2.477%) | in range -236520..-234480, 9 ranges, HYPE 57.52 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.47 | $1.9585 (4.352%, 98.3%/yr) | -1.189% | -26.9% | $45.00 (0.000%) | LP fees $2.0060 + funding $0.0702 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3506 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.41 | $4.8423 (10.761%, 243.1%/yr) | -1.307% | -29.5% | $45.00 (0.000%) | LP fees $5.0360 + funding $0.0817 − hedge fees $0.2754 (226 trades); short 0.3915 vs LP 0.4287 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0037 (-0.008%, -0.2%/yr) | -0.008% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1087 (0.241%, 5.5%/yr) | 0.241% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0907 (0.202%, 4.6%/yr) | 0.202% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 7.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1101 (0.245%, 5.5%/yr) | 0.245% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 7.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
