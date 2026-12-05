# Paper book, junior strategies

Marked 2026-12-05T02:25:38Z, 13.40 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.03 | $1.9184 (4.248%, 115.7%/yr) | -6.934% | -188.9% | $44.08 (-2.396%) | in range -236650..-234640, 9 ranges, HYPE 57.51 |
| Nest ±20%, own rule | $41.90 | $1.2421 (2.760%, 75.2%/yr) | -6.884% | -187.5% | $43.92 (-2.406%) | in range -237970..-233900, 3 ranges, HYPE 57.51 |
| Project X 0.05% ±10%, own rule | $41.61 | $3.5636 (7.919%, 215.7%/yr) | -7.544% | -205.5% | $43.91 (-2.425%) | in range -236510..-234500, 9 ranges, HYPE 57.71 |
| Project X 0.05% ±20%, own rule | $42.44 | $1.8152 (4.034%, 109.9%/yr) | -5.685% | -154.9% | $43.91 (-2.425%) | in range -237910..-233850, 3 ranges, HYPE 57.71 |
| Project X 0.3% ±10%, own rule | $41.66 | $4.5881 (10.196%, 277.7%/yr) | -7.412% | -201.9% | $43.97 (-2.278%) | in range -236520..-234480, 9 ranges, HYPE 57.76 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.59 | $1.4892 (3.309%, 90.2%/yr) | -0.905% | -24.6% | $45.00 (0.000%) | LP fees $1.5273 + funding $0.0559 − hedge fees $0.0940 (118 trades); short 0.3285 vs LP 0.3385 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $3.6795 (8.177%, 222.7%/yr) | -1.113% | -30.3% | $45.00 (0.000%) | LP fees $3.8317 + funding $0.0663 − hedge fees $0.2184 (177 trades); short 0.3925 vs LP 0.4056 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0212 (-0.047%, -1.3%/yr) | -0.047% | -1.3% | $45.00 (0.000%) | Hypercore reports 8.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0893 (0.198%, 5.4%/yr) | 0.198% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0712 (0.158%, 4.3%/yr) | 0.158% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.72% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0881 (0.196%, 5.3%/yr) | 0.196% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.56% realised 24h, HyperLend 5.72% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
