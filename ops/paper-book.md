# Paper book, junior strategies

Marked 2026-12-05T05:39:33Z, 13.53 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.79 | $1.9618 (4.344%, 117.1%/yr) | -5.253% | -141.7% | $44.90 (-0.574%) | in range -236650..-234640, 9 ranges, HYPE 59.71 |
| Nest ±20%, own rule | $42.68 | $1.2668 (2.815%, 75.9%/yr) | -5.156% | -139.1% | $44.74 (-0.581%) | in range -237970..-233900, 3 ranges, HYPE 59.71 |
| Project X 0.05% ±10%, own rule | $42.59 | $3.6503 (8.112%, 218.8%/yr) | -5.357% | -144.5% | $44.75 (-0.551%) | in range -236510..-234500, 9 ranges, HYPE 59.98 |
| Project X 0.05% ±20%, own rule | $43.28 | $1.8662 (4.147%, 111.8%/yr) | -3.833% | -103.4% | $44.75 (-0.551%) | in range -237910..-233850, 3 ranges, HYPE 59.98 |
| Project X 0.3% ±10%, own rule | $42.68 | $4.7093 (10.465%, 282.2%/yr) | -5.151% | -138.9% | $44.83 (-0.377%) | in range -236520..-234480, 9 ranges, HYPE 60.06 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.61 | $1.5361 (3.414%, 92.1%/yr) | -0.873% | -23.6% | $45.00 (0.000%) | LP fees $1.5724 + funding $0.0585 − hedge fees $0.0948 (119 trades); short 0.2973 vs LP 0.2806 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.55 | $3.7868 (8.415%, 227.0%/yr) | -1.007% | -27.2% | $45.00 (0.000%) | LP fees $3.9383 + funding $0.0693 − hedge fees $0.2208 (179 trades); short 0.3042 vs LP 0.2893 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0200 (-0.044%, -1.2%/yr) | -0.044% | -1.2% | $45.00 (0.000%) | Hypercore reports 8.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0907 (0.202%, 5.4%/yr) | 0.202% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0720 (0.160%, 4.3%/yr) | 0.160% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0894 (0.199%, 5.4%/yr) | 0.199% | 5.4% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.70% realised 24h, HyperLend 4.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
