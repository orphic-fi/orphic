# Paper book, junior strategies

Marked 2026-12-05T05:54:54Z, 13.54 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.56 | $1.9621 (4.344%, 117.1%/yr) | -5.770% | -155.5% | $44.60 (-1.258%) | in range -236650..-234640, 9 ranges, HYPE 58.88 |
| Nest ±20%, own rule | $42.41 | $1.2670 (2.816%, 75.9%/yr) | -5.747% | -154.9% | $44.43 (-1.266%) | in range -237970..-233900, 3 ranges, HYPE 58.88 |
| Project X 0.05% ±10%, own rule | $42.30 | $3.6528 (8.117%, 218.7%/yr) | -5.993% | -161.5% | $44.45 (-1.227%) | in range -236510..-234500, 9 ranges, HYPE 59.16 |
| Project X 0.05% ±20%, own rule | $43.01 | $1.8644 (4.143%, 111.6%/yr) | -4.426% | -119.3% | $44.45 (-1.227%) | in range -237910..-233850, 3 ranges, HYPE 59.16 |
| Project X 0.3% ±10%, own rule | $42.39 | $4.7139 (10.475%, 282.3%/yr) | -5.791% | -156.0% | $44.52 (-1.073%) | in range -236520..-234480, 9 ranges, HYPE 59.22 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.61 | $1.5345 (3.410%, 91.9%/yr) | -0.857% | -23.1% | $45.00 (0.000%) | LP fees $1.5708 + funding $0.0585 − hedge fees $0.0948 (119 trades); short 0.2973 vs LP 0.3012 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.55 | $3.7908 (8.424%, 227.0%/yr) | -1.002% | -27.0% | $45.00 (0.000%) | LP fees $3.9423 + funding $0.0693 − hedge fees $0.2208 (179 trades); short 0.3042 vs LP 0.3314 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0194 (-0.043%, -1.2%/yr) | -0.043% | -1.2% | $45.00 (0.000%) | Hypercore reports 8.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0908 (0.202%, 5.4%/yr) | 0.202% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0721 (0.160%, 4.3%/yr) | 0.160% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0895 (0.199%, 5.4%/yr) | 0.199% | 5.4% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.70% realised 24h, HyperLend 4.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
