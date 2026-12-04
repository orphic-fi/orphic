# Paper book, junior strategies

Marked 2026-12-04T12:37:36Z, 12.82 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.00 | $1.9007 (4.208%, 119.8%/yr) | -2.586% | -73.6% | $46.41 (2.755%) | in range -236260..-234240, 8 ranges, HYPE 63.74 |
| Nest ±20%, own rule | $43.59 | $1.1533 (2.563%, 72.9%/yr) | -3.125% | -89.0% | $46.24 (2.753%) | in range -237970..-233900, 3 ranges, HYPE 63.74 |
| Project X 0.05% ±10%, own rule | $44.16 | $3.0807 (6.846%, 194.9%/yr) | -1.858% | -52.9% | $46.28 (2.846%) | in range -235650..-233630, 8 ranges, HYPE 64.10 |
| Project X 0.05% ±20%, own rule | $44.05 | $1.5902 (3.534%, 100.6%/yr) | -2.104% | -59.9% | $46.28 (2.846%) | in range -237910..-233850, 3 ranges, HYPE 64.10 |
| Project X 0.3% ±10%, own rule | $44.03 | $3.8600 (8.578%, 244.1%/yr) | -2.147% | -61.1% | $46.37 (3.051%) | in range -235620..-233520, 8 ranges, HYPE 64.21 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.48 | $1.2916 (2.870%, 81.7%/yr) | -1.162% | -33.1% | $45.00 (0.000%) | LP fees $1.3279 + funding $0.0518 − hedge fees $0.0880 (110 trades); short 0.2170 vs LP 0.1811 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.24 | $3.0601 (6.800%, 193.5%/yr) | -1.686% | -48.0% | $45.00 (0.000%) | LP fees $3.2011 + funding $0.0606 − hedge fees $0.2016 (165 trades); short 0.3981 vs LP 0.3323 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0151 (0.034%, 1.0%/yr) | 0.034% | 1.0% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0845 (0.188%, 5.3%/yr) | 0.188% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0684 (0.152%, 4.3%/yr) | 0.152% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.83% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0832 (0.185%, 5.3%/yr) | 0.185% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.54% realised 24h, HyperLend 3.83% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
