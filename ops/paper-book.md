# Paper book, junior strategies

Marked 2026-12-03T12:51:00Z, 11.83 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.21 | $1.8864 (4.177%, 128.8%/yr) | -8.748% | -269.8% | $43.85 (-2.902%) | in range -236260..-234240, 8 ranges, HYPE 56.90 |
| Nest ±20%, own rule | $41.47 | $1.0427 (2.317%, 71.5%/yr) | -7.848% | -242.1% | $43.69 (-2.913%) | in range -237970..-233900, 3 ranges, HYPE 56.90 |
| Project X 0.05% ±10%, own rule | $42.15 | $2.5134 (5.585%, 172.3%/yr) | -6.325% | -195.1% | $43.79 (-2.679%) | in range -236630..-234620, 7 ranges, HYPE 57.40 |
| Project X 0.05% ±20%, own rule | $41.78 | $1.2755 (2.834%, 87.4%/yr) | -7.145% | -220.4% | $43.79 (-2.679%) | in range -237910..-233850, 3 ranges, HYPE 57.40 |
| Project X 0.3% ±10%, own rule | $42.25 | $3.0636 (6.808%, 210.0%/yr) | -6.119% | -188.7% | $43.84 (-2.575%) | in range -236820..-234780, 7 ranges, HYPE 57.40 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.74 | $1.0256 (2.279%, 70.3%/yr) | -0.579% | -17.9% | $45.00 (0.000%) | LP fees $1.0491 + funding $0.0494 − hedge fees $0.0729 (93 trades); short 0.3199 vs LP 0.3426 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.62 | $2.4119 (5.360%, 165.3%/yr) | -0.837% | -25.8% | $45.00 (0.000%) | LP fees $2.5228 + funding $0.0549 − hedge fees $0.1658 (147 trades); short 0.2618 vs LP 0.3479 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0066 (0.015%, 0.5%/yr) | 0.015% | 0.5% | $45.00 (0.000%) | Hypercore reports 11.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0777 (0.173%, 5.3%/yr) | 0.173% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0634 (0.141%, 4.3%/yr) | 0.141% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0765 (0.170%, 5.2%/yr) | 0.170% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.73% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
