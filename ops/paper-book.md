# Paper book, junior strategies

Marked 2026-12-05T02:53:32Z, 13.42 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.03 | $1.9411 (4.298%, 116.9%/yr) | -6.942% | -188.8% | $44.05 (-2.459%) | in range -236650..-234640, 9 ranges, HYPE 57.43 |
| Nest ±20%, own rule | $41.89 | $1.2551 (2.789%, 75.9%/yr) | -6.918% | -188.2% | $43.89 (-2.469%) | in range -237970..-233900, 3 ranges, HYPE 57.43 |
| Project X 0.05% ±10%, own rule | $41.65 | $3.5860 (7.969%, 216.8%/yr) | -7.437% | -202.3% | $43.93 (-2.379%) | in range -236510..-234500, 9 ranges, HYPE 57.76 |
| Project X 0.05% ±20%, own rule | $42.47 | $1.8264 (4.059%, 110.4%/yr) | -5.613% | -152.7% | $43.93 (-2.379%) | in range -237910..-233850, 3 ranges, HYPE 57.76 |
| Project X 0.3% ±10%, own rule | $41.70 | $4.6229 (10.273%, 279.4%/yr) | -7.340% | -199.6% | $43.97 (-2.282%) | in range -236520..-234480, 9 ranges, HYPE 57.76 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.60 | $1.4991 (3.331%, 90.6%/yr) | -0.882% | -24.0% | $45.00 (0.000%) | LP fees $1.5372 + funding $0.0559 − hedge fees $0.0940 (118 trades); short 0.3285 vs LP 0.3371 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.53 | $3.7101 (8.245%, 224.3%/yr) | -1.045% | -28.4% | $45.00 (0.000%) | LP fees $3.8622 + funding $0.0663 − hedge fees $0.2184 (177 trades); short 0.3925 vs LP 0.4061 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0205 (-0.046%, -1.2%/yr) | -0.046% | -1.2% | $45.00 (0.000%) | Hypercore reports 8.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0896 (0.199%, 5.4%/yr) | 0.199% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0713 (0.159%, 4.3%/yr) | 0.159% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.64% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0883 (0.196%, 5.3%/yr) | 0.196% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.63% realised 24h, HyperLend 5.64% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
