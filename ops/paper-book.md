# Paper book, junior strategies

Marked 2026-12-05T02:10:17Z, 13.39 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.31 | $1.9157 (4.242%, 115.6%/yr) | -6.322% | -172.4% | $44.37 (-1.762%) | in range -236650..-234640, 9 ranges, HYPE 58.28 |
| Nest ±20%, own rule | $42.18 | $1.2406 (2.757%, 75.2%/yr) | -6.269% | -170.9% | $44.20 (-1.770%) | in range -237970..-233900, 3 ranges, HYPE 58.28 |
| Project X 0.05% ±10%, own rule | $41.97 | $3.5517 (7.893%, 215.2%/yr) | -6.737% | -183.7% | $44.23 (-1.717%) | in range -236510..-234500, 9 ranges, HYPE 58.57 |
| Project X 0.05% ±20%, own rule | $42.75 | $1.8126 (4.028%, 109.8%/yr) | -4.994% | -136.2% | $44.23 (-1.717%) | in range -237910..-233850, 3 ranges, HYPE 58.57 |
| Project X 0.3% ±10%, own rule | $41.95 | $4.5694 (10.154%, 276.8%/yr) | -6.775% | -184.7% | $44.24 (-1.700%) | in range -236520..-234480, 9 ranges, HYPE 58.46 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.59 | $1.4869 (3.304%, 90.1%/yr) | -0.920% | -25.1% | $45.00 (0.000%) | LP fees $1.5249 + funding $0.0559 − hedge fees $0.0940 (118 trades); short 0.3285 vs LP 0.3160 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.48 | $3.6630 (8.140%, 221.9%/yr) | -1.163% | -31.7% | $45.00 (0.000%) | LP fees $3.8151 + funding $0.0663 − hedge fees $0.2184 (177 trades); short 0.3925 vs LP 0.3691 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0219 (-0.049%, -1.3%/yr) | -0.049% | -1.3% | $45.00 (0.000%) | Hypercore reports 8.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0892 (0.198%, 5.4%/yr) | 0.198% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0711 (0.158%, 4.3%/yr) | 0.158% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.69% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0879 (0.195%, 5.3%/yr) | 0.195% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.53% realised 24h, HyperLend 5.69% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
