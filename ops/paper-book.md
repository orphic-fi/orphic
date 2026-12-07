# Paper book, junior strategies

Marked 2026-12-07T05:24:59Z, 15.52 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.55 | $2.0775 (4.600%, 108.2%/yr) | -5.796% | -136.3% | $46.10 (2.074%) | in range -236040..-234020, 12 ranges, HYPE 62.92 |
| Nest ±20%, own rule | $43.67 | $1.4081 (3.129%, 73.6%/yr) | -2.948% | -69.3% | $45.93 (2.071%) | in range -237970..-233900, 3 ranges, HYPE 62.92 |
| Project X 0.05% ±10%, own rule | $42.80 | $4.4771 (9.949%, 233.9%/yr) | -4.895% | -115.1% | $45.98 (2.177%) | in range -236620..-234600, 11 ranges, HYPE 63.29 |
| Project X 0.05% ±20%, own rule | $44.61 | $2.3159 (5.146%, 121.0%/yr) | -0.873% | -20.5% | $45.98 (2.177%) | in range -237910..-233850, 3 ranges, HYPE 63.29 |
| Project X 0.3% ±10%, own rule | $44.56 | $5.8466 (12.992%, 305.5%/yr) | -0.987% | -23.2% | $45.97 (2.158%) | in range -236520..-234480, 9 ranges, HYPE 63.13 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.9272 (4.283%, 100.7%/yr) | -1.105% | -26.0% | $45.00 (0.000%) | LP fees $1.9708 + funding $0.0690 − hedge fees $0.1126 (143 trades); short 0.2164 vs LP 0.2048 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.48 | $4.7551 (10.567%, 248.5%/yr) | -1.163% | -27.4% | $45.00 (0.000%) | LP fees $4.9395 + funding $0.0802 − hedge fees $0.2646 (215 trades); short 0.1600 vs LP 0.1513 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0036 (-0.008%, -0.2%/yr) | -0.008% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1047 (0.233%, 5.5%/yr) | 0.233% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0867 (0.193%, 4.5%/yr) | 0.193% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1056 (0.235%, 5.5%/yr) | 0.235% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.03% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
