# Paper book, junior strategies

Marked 2026-12-06T01:26:38Z, 14.36 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.27 | $2.0559 (4.552%, 115.7%/yr) | -6.416% | -163.1% | $44.77 (-0.864%) | in range -237250..-235240, 10 ranges, HYPE 59.36 |
| Nest ±20%, own rule | $42.67 | $1.3631 (3.029%, 77.0%/yr) | -5.187% | -131.9% | $44.61 (-0.871%) | in range -237970..-233900, 3 ranges, HYPE 59.36 |
| Project X 0.05% ±10%, own rule | $41.59 | $4.1198 (9.155%, 232.7%/yr) | -7.579% | -192.7% | $44.53 (-1.045%) | in range -236620..-234600, 11 ranges, HYPE 59.38 |
| Project X 0.05% ±20%, own rule | $43.33 | $2.1101 (4.689%, 119.2%/yr) | -3.717% | -94.5% | $44.53 (-1.045%) | in range -237910..-233850, 3 ranges, HYPE 59.38 |
| Project X 0.3% ±10%, own rule | $43.17 | $5.4118 (12.026%, 305.7%/yr) | -4.061% | -103.2% | $44.60 (-0.891%) | in range -236520..-234480, 9 ranges, HYPE 59.44 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.7498 (3.889%, 98.9%/yr) | -1.029% | -26.2% | $45.00 (0.000%) | LP fees $1.7885 + funding $0.0642 − hedge fees $0.1029 (127 trades); short 0.3114 vs LP 0.2975 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.57 | $4.3911 (9.758%, 248.1%/yr) | -0.957% | -24.3% | $45.00 (0.000%) | LP fees $4.5567 + funding $0.0759 − hedge fees $0.2414 (193 trades); short 0.3491 vs LP 0.3256 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0073 (-0.016%, -0.4%/yr) | -0.016% | -0.4% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0975 (0.217%, 5.5%/yr) | 0.217% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0800 (0.178%, 4.5%/yr) | 0.178% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.39% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0978 (0.217%, 5.5%/yr) | 0.217% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.14% realised 24h, HyperLend 7.39% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
