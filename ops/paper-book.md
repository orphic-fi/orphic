# Paper book, junior strategies

Marked 2026-12-04T23:54:39Z, 13.29 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.38 | $1.9099 (4.229%, 116.1%/yr) | -3.952% | -108.5% | $45.31 (0.318%) | in range -236260..-234240, 8 ranges, HYPE 60.79 |
| Nest ±20%, own rule | $42.96 | $1.2245 (2.721%, 74.7%/yr) | -4.543% | -124.7% | $45.14 (0.312%) | in range -237970..-233900, 3 ranges, HYPE 60.79 |
| Project X 0.05% ±10%, own rule | $42.70 | $3.4454 (7.656%, 210.2%/yr) | -5.112% | -140.3% | $45.14 (0.319%) | in range -236510..-234500, 9 ranges, HYPE 61.03 |
| Project X 0.05% ±20%, own rule | $43.49 | $1.7695 (3.932%, 108.0%/yr) | -3.352% | -92.0% | $45.14 (0.319%) | in range -237910..-233850, 3 ranges, HYPE 61.03 |
| Project X 0.3% ±10%, own rule | $42.72 | $4.4161 (9.814%, 269.4%/yr) | -5.070% | -139.2% | $45.25 (0.553%) | in range -236520..-234480, 9 ranges, HYPE 61.19 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.60 | $1.4484 (3.219%, 88.4%/yr) | -0.893% | -24.5% | $45.00 (0.000%) | LP fees $1.4867 + funding $0.0536 − hedge fees $0.0919 (116 trades); short 0.2520 vs LP 0.2540 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.49 | $3.5309 (7.846%, 215.4%/yr) | -1.123% | -30.8% | $45.00 (0.000%) | LP fees $3.6802 + funding $0.0639 − hedge fees $0.2133 (174 trades); short 0.2420 vs LP 0.2322 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0195 (-0.043%, -1.2%/yr) | -0.043% | -1.2% | $45.00 (0.000%) | Hypercore reports 9.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0877 (0.195%, 5.4%/yr) | 0.195% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0706 (0.157%, 4.3%/yr) | 0.157% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0865 (0.192%, 5.3%/yr) | 0.192% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.85% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
