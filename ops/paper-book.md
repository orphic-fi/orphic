# Paper book, junior strategies

Marked 2026-12-07T21:49:08Z, 16.21 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.33 | $2.0967 (4.642%, 104.6%/yr) | -10.697% | -240.9% | $44.28 (-1.963%) | in range -236890..-234870, 13 ranges, HYPE 58.03 |
| Nest ±20%, own rule | $42.29 | $1.4386 (3.197%, 72.0%/yr) | -6.022% | -135.6% | $44.11 (-1.972%) | in range -237970..-233900, 3 ranges, HYPE 58.03 |
| Project X 0.05% ±10%, own rule | $41.61 | $4.6515 (10.337%, 232.8%/yr) | -7.524% | -169.5% | $44.01 (-2.190%) | in range -236620..-234600, 11 ranges, HYPE 57.99 |
| Project X 0.05% ±20%, own rule | $43.10 | $2.3662 (5.258%, 118.4%/yr) | -4.224% | -95.1% | $44.01 (-2.190%) | in range -237910..-233850, 3 ranges, HYPE 57.99 |
| Project X 0.3% ±10%, own rule | $43.17 | $5.9774 (13.283%, 299.1%/yr) | -4.059% | -91.4% | $44.07 (-2.058%) | in range -236520..-234480, 9 ranges, HYPE 58.03 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.48 | $1.9681 (4.374%, 98.5%/yr) | -1.165% | -26.2% | $45.00 (0.000%) | LP fees $2.0154 + funding $0.0704 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3351 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.43 | $4.8604 (10.801%, 243.2%/yr) | -1.275% | -28.7% | $45.00 (0.000%) | LP fees $5.0546 + funding $0.0820 − hedge fees $0.2761 (227 trades); short 0.4191 vs LP 0.4022 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0042 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1089 (0.242%, 5.5%/yr) | 0.242% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0912 (0.203%, 4.6%/yr) | 0.203% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 7.73% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1106 (0.246%, 5.5%/yr) | 0.246% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 7.73% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
