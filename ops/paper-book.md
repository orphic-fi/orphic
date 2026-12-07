# Paper book, junior strategies

Marked 2026-12-07T13:10:39Z, 15.85 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.18 | $2.0798 (4.605%, 106.1%/yr) | -8.823% | -203.2% | $44.80 (-0.807%) | in range -236040..-234020, 12 ranges, HYPE 59.43 |
| Nest ±20%, own rule | $42.74 | $1.4156 (3.146%, 72.5%/yr) | -5.022% | -115.7% | $44.63 (-0.815%) | in range -237970..-233900, 3 ranges, HYPE 59.43 |
| Project X 0.05% ±10%, own rule | $41.99 | $4.5480 (10.107%, 232.8%/yr) | -6.683% | -153.9% | $44.50 (-1.109%) | in range -236620..-234600, 11 ranges, HYPE 59.30 |
| Project X 0.05% ±20%, own rule | $43.52 | $2.3236 (5.164%, 118.9%/yr) | -3.299% | -76.0% | $44.50 (-1.109%) | in range -237910..-233850, 3 ranges, HYPE 59.30 |
| Project X 0.3% ±10%, own rule | $43.55 | $5.8676 (13.039%, 300.3%/yr) | -3.223% | -74.2% | $44.52 (-1.069%) | in range -236520..-234480, 9 ranges, HYPE 59.23 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.48 | $1.9307 (4.290%, 98.8%/yr) | -1.164% | -26.8% | $45.00 (0.000%) | LP fees $1.9776 + funding $0.0686 − hedge fees $0.1155 (148 trades); short 0.3006 vs LP 0.3010 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.39 | $4.7662 (10.592%, 244.0%/yr) | -1.349% | -31.1% | $45.00 (0.000%) | LP fees $4.9580 + funding $0.0798 − hedge fees $0.2716 (222 trades); short 0.3384 vs LP 0.3398 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0034 (-0.008%, -0.2%/yr) | -0.008% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1068 (0.237%, 5.5%/yr) | 0.237% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0882 (0.196%, 4.5%/yr) | 0.196% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1076 (0.239%, 5.5%/yr) | 0.239% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.03% realised 24h, HyperLend 3.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
