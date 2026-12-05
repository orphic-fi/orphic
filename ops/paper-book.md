# Paper book, junior strategies

Marked 2026-12-05T01:39:20Z, 13.37 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.74 | $1.9116 (4.232%, 115.6%/yr) | -5.377% | -146.8% | $44.67 (-1.094%) | in range -236260..-234240, 8 ranges, HYPE 59.08 |
| Nest ±20%, own rule | $42.45 | $1.2372 (2.749%, 75.1%/yr) | -5.668% | -154.8% | $44.50 (-1.102%) | in range -237970..-233900, 3 ranges, HYPE 59.08 |
| Project X 0.05% ±10%, own rule | $42.24 | $3.5257 (7.835%, 213.9%/yr) | -6.139% | -167.6% | $44.51 (-1.091%) | in range -236510..-234500, 9 ranges, HYPE 59.33 |
| Project X 0.05% ±20%, own rule | $43.00 | $1.8026 (4.006%, 109.4%/yr) | -4.441% | -121.3% | $44.51 (-1.091%) | in range -237910..-233850, 3 ranges, HYPE 59.33 |
| Project X 0.3% ±10%, own rule | $42.29 | $4.5314 (10.070%, 275.0%/yr) | -6.027% | -164.6% | $44.59 (-0.901%) | in range -236520..-234480, 9 ranges, HYPE 59.43 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.60 | $1.4779 (3.284%, 89.7%/yr) | -0.882% | -24.1% | $45.00 (0.000%) | LP fees $1.5161 + funding $0.0548 − hedge fees $0.0930 (117 trades); short 0.2914 vs LP 0.2966 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.51 | $3.6304 (8.067%, 220.3%/yr) | -1.098% | -30.0% | $45.00 (0.000%) | LP fees $3.7817 + funding $0.0650 − hedge fees $0.2164 (176 trades); short 0.3138 vs LP 0.3196 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0224 (-0.050%, -1.4%/yr) | -0.050% | -1.4% | $45.00 (0.000%) | Hypercore reports 8.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0888 (0.197%, 5.4%/yr) | 0.197% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0710 (0.158%, 4.3%/yr) | 0.158% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.92% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0876 (0.195%, 5.3%/yr) | 0.195% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.36% realised 24h, HyperLend 4.92% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
