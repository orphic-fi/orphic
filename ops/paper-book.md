# Paper book, junior strategies

Marked 2026-12-05T03:54:55Z, 13.46 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.65 | $1.9523 (4.323%, 117.2%/yr) | -5.563% | -150.8% | $44.73 (-0.966%) | in range -236650..-234640, 9 ranges, HYPE 59.24 |
| Nest ±20%, own rule | $42.52 | $1.2615 (2.803%, 76.0%/yr) | -5.502% | -149.2% | $44.56 (-0.974%) | in range -237970..-233900, 3 ranges, HYPE 59.24 |
| Project X 0.05% ±10%, own rule | $42.43 | $3.6192 (8.043%, 218.1%/yr) | -5.705% | -154.7% | $44.61 (-0.856%) | in range -236510..-234500, 9 ranges, HYPE 59.61 |
| Project X 0.05% ±20%, own rule | $43.14 | $1.8496 (4.110%, 111.4%/yr) | -4.130% | -112.0% | $44.61 (-0.856%) | in range -237910..-233850, 3 ranges, HYPE 59.61 |
| Project X 0.3% ±10%, own rule | $42.46 | $4.6645 (10.366%, 281.1%/yr) | -5.655% | -153.3% | $44.63 (-0.821%) | in range -236520..-234480, 9 ranges, HYPE 59.53 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.59 | $1.5206 (3.379%, 91.6%/yr) | -0.915% | -24.8% | $45.00 (0.000%) | LP fees $1.5577 + funding $0.0569 − hedge fees $0.0940 (118 trades); short 0.3285 vs LP 0.2898 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $3.7479 (8.329%, 225.8%/yr) | -1.102% | -29.9% | $45.00 (0.000%) | LP fees $3.8989 + funding $0.0674 − hedge fees $0.2184 (177 trades); short 0.3925 vs LP 0.3157 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0203 (-0.045%, -1.2%/yr) | -0.045% | -1.2% | $45.00 (0.000%) | Hypercore reports 8.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0900 (0.200%, 5.4%/yr) | 0.200% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0716 (0.159%, 4.3%/yr) | 0.159% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.46% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0887 (0.197%, 5.3%/yr) | 0.197% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.66% realised 24h, HyperLend 4.46% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
