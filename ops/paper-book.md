# Paper book, junior strategies

Marked 2026-12-03T13:49:40Z, 11.87 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.41 | $1.8874 (4.179%, 128.5%/yr) | -6.099% | -187.5% | $44.73 (-0.969%) | in range -236260..-234240, 8 ranges, HYPE 59.23 |
| Nest ±20%, own rule | $42.31 | $1.0502 (2.334%, 71.7%/yr) | -5.974% | -183.6% | $44.56 (-0.977%) | in range -237970..-233900, 3 ranges, HYPE 59.23 |
| Project X 0.05% ±10%, own rule | $43.16 | $2.5694 (5.710%, 175.5%/yr) | -4.096% | -125.9% | $44.74 (-0.588%) | in range -236630..-234620, 7 ranges, HYPE 59.94 |
| Project X 0.05% ±20%, own rule | $42.70 | $1.3024 (2.894%, 89.0%/yr) | -5.117% | -157.3% | $44.74 (-0.588%) | in range -237910..-233850, 3 ranges, HYPE 59.94 |
| Project X 0.3% ±10%, own rule | $43.15 | $3.1299 (6.955%, 213.8%/yr) | -4.115% | -126.5% | $44.83 (-0.375%) | in range -236820..-234780, 7 ranges, HYPE 60.07 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.69 | $1.0492 (2.331%, 71.7%/yr) | -0.689% | -21.2% | $45.00 (0.000%) | LP fees $1.0729 + funding $0.0496 − hedge fees $0.0734 (94 trades); short 0.3392 vs LP 0.2776 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.49 | $2.4683 (5.485%, 168.6%/yr) | -1.138% | -35.0% | $45.00 (0.000%) | LP fees $2.5813 + funding $0.0551 − hedge fees $0.1680 (148 trades); short 0.3483 vs LP 0.2103 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0076 (0.017%, 0.5%/yr) | 0.017% | 0.5% | $45.00 (0.000%) | Hypercore reports 11.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0779 (0.173%, 5.3%/yr) | 0.173% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0636 (0.141%, 4.3%/yr) | 0.141% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.82% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0767 (0.170%, 5.2%/yr) | 0.170% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.49% realised 24h, HyperLend 3.82% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
