# Paper book, junior strategies

Marked 2026-12-04T13:08:18Z, 12.85 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.97 | $1.9009 (4.209%, 119.6%/yr) | -2.654% | -75.4% | $46.34 (2.606%) | in range -236260..-234240, 8 ranges, HYPE 63.56 |
| Nest ±20%, own rule | $43.56 | $1.1546 (2.566%, 72.9%/yr) | -3.204% | -91.0% | $46.17 (2.604%) | in range -237970..-233900, 3 ranges, HYPE 63.56 |
| Project X 0.05% ±10%, own rule | $44.09 | $3.0885 (6.863%, 195.0%/yr) | -2.020% | -57.4% | $46.20 (2.673%) | in range -235650..-233630, 8 ranges, HYPE 63.89 |
| Project X 0.05% ±20%, own rule | $44.01 | $1.5938 (3.542%, 100.6%/yr) | -2.191% | -62.3% | $46.20 (2.673%) | in range -237910..-233850, 3 ranges, HYPE 63.89 |
| Project X 0.3% ±10%, own rule | $43.85 | $3.8670 (8.593%, 244.2%/yr) | -2.545% | -72.3% | $46.20 (2.669%) | in range -235620..-233520, 8 ranges, HYPE 63.75 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.2942 (2.876%, 81.7%/yr) | -1.132% | -32.2% | $45.00 (0.000%) | LP fees $1.3311 + funding $0.0519 − hedge fees $0.0888 (111 trades); short 0.1885 vs LP 0.1859 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.28 | $3.0651 (6.811%, 193.5%/yr) | -1.601% | -45.5% | $45.00 (0.000%) | LP fees $3.2070 + funding $0.0609 − hedge fees $0.2028 (166 trades); short 0.3574 vs LP 0.3518 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0153 (0.034%, 1.0%/yr) | 0.034% | 1.0% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0846 (0.188%, 5.3%/yr) | 0.188% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0684 (0.152%, 4.3%/yr) | 0.152% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.83% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0833 (0.185%, 5.3%/yr) | 0.185% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.54% realised 24h, HyperLend 3.83% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
