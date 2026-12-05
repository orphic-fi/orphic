# Paper book, junior strategies

Marked 2026-12-05T20:21:58Z, 14.15 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.23 | $2.0529 (4.545%, 117.3%/yr) | -6.497% | -167.6% | $44.75 (-0.911%) | in range -237250..-235240, 10 ranges, HYPE 59.30 |
| Nest ±20%, own rule | $42.63 | $1.3489 (2.998%, 77.3%/yr) | -5.260% | -135.7% | $44.59 (-0.919%) | in range -237970..-233900, 3 ranges, HYPE 59.30 |
| Project X 0.05% ±10%, own rule | $41.56 | $4.0669 (9.038%, 233.2%/yr) | -7.635% | -197.0% | $44.56 (-0.975%) | in range -236620..-234600, 11 ranges, HYPE 59.47 |
| Project X 0.05% ±20%, own rule | $43.33 | $2.0843 (4.632%, 119.5%/yr) | -3.713% | -95.8% | $44.56 (-0.975%) | in range -237910..-233850, 3 ranges, HYPE 59.47 |
| Project X 0.3% ±10%, own rule | $43.17 | $5.3481 (11.885%, 306.6%/yr) | -4.066% | -104.9% | $44.66 (-0.747%) | in range -236520..-234480, 9 ranges, HYPE 59.62 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.7271 (3.838%, 99.0%/yr) | -1.023% | -26.4% | $45.00 (0.000%) | LP fees $1.7656 + funding $0.0631 − hedge fees $0.1016 (125 trades); short 0.3006 vs LP 0.2952 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.55 | $4.3362 (9.636%, 248.6%/yr) | -0.991% | -25.6% | $45.00 (0.000%) | LP fees $4.5006 + funding $0.0746 − hedge fees $0.2390 (191 trades); short 0.3421 vs LP 0.3164 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0083 (-0.018%, -0.5%/yr) | -0.018% | -0.5% | $45.00 (0.000%) | Hypercore reports 9.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0963 (0.214%, 5.5%/yr) | 0.214% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0779 (0.173%, 4.5%/yr) | 0.173% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 9.16% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0957 (0.213%, 5.5%/yr) | 0.213% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.78% realised 24h, HyperLend 9.16% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
