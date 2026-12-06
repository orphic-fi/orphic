# Paper book, junior strategies

Marked 2026-12-06T09:49:50Z, 14.71 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.41 | $2.0578 (4.556%, 113.1%/yr) | -6.105% | -151.5% | $45.42 (0.558%) | OUT -237250..-235240, 10 ranges, HYPE 61.08 |
| Nest ±20%, own rule | $43.19 | $1.3783 (3.063%, 76.0%/yr) | -4.023% | -99.8% | $45.25 (0.553%) | in range -237970..-233900, 3 ranges, HYPE 61.08 |
| Project X 0.05% ±10%, own rule | $42.21 | $4.2479 (9.440%, 234.3%/yr) | -6.191% | -153.6% | $45.20 (0.445%) | in range -236620..-234600, 11 ranges, HYPE 61.19 |
| Project X 0.05% ±20%, own rule | $43.95 | $2.1867 (4.859%, 120.6%/yr) | -2.329% | -57.8% | $45.20 (0.445%) | in range -237910..-233850, 3 ranges, HYPE 61.19 |
| Project X 0.3% ±10%, own rule | $43.82 | $5.5559 (12.347%, 306.4%/yr) | -2.621% | -65.1% | $45.20 (0.435%) | in range -236520..-234480, 9 ranges, HYPE 61.05 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.8157 (4.035%, 100.1%/yr) | -1.123% | -27.9% | $45.00 (0.000%) | LP fees $1.8563 + funding $0.0657 − hedge fees $0.1064 (131 trades); short 0.2709 vs LP 0.2534 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.49 | $4.5127 (10.028%, 248.9%/yr) | -1.140% | -28.3% | $45.00 (0.000%) | LP fees $4.6836 + funding $0.0774 − hedge fees $0.2483 (197 trades); short 0.2782 vs LP 0.2475 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0064 (-0.014%, -0.4%/yr) | -0.014% | -0.4% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0997 (0.222%, 5.5%/yr) | 0.222% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0824 (0.183%, 4.5%/yr) | 0.183% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 4.34% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1005 (0.223%, 5.5%/yr) | 0.223% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.98% realised 24h, HyperLend 4.34% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
