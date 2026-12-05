# Paper book, junior strategies

Marked 2026-12-05T23:55:12Z, 14.29 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.16 | $2.0552 (4.551%, 116.2%/yr) | -6.657% | -170.0% | $44.50 (-1.464%) | in range -237250..-235240, 10 ranges, HYPE 58.64 |
| Nest ±20%, own rule | $42.42 | $1.3601 (3.022%, 77.2%/yr) | -5.727% | -146.2% | $44.34 (-1.472%) | in range -237970..-233900, 3 ranges, HYPE 58.64 |
| Project X 0.05% ±10%, own rule | $41.35 | $4.1068 (9.126%, 233.0%/yr) | -8.100% | -206.8% | $44.29 (-1.577%) | in range -236620..-234600, 11 ranges, HYPE 58.74 |
| Project X 0.05% ±20%, own rule | $43.10 | $2.0991 (4.665%, 119.1%/yr) | -4.226% | -107.9% | $44.29 (-1.577%) | in range -237910..-233850, 3 ranges, HYPE 58.74 |
| Project X 0.3% ±10%, own rule | $42.83 | $5.3861 (11.969%, 305.6%/yr) | -4.826% | -123.2% | $44.29 (-1.578%) | in range -236520..-234480, 9 ranges, HYPE 58.61 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.7396 (3.866%, 98.7%/yr) | -1.035% | -26.4% | $45.00 (0.000%) | LP fees $1.7787 + funding $0.0638 − hedge fees $0.1029 (127 trades); short 0.3114 vs LP 0.3139 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.56 | $4.3680 (9.707%, 247.9%/yr) | -0.986% | -25.2% | $45.00 (0.000%) | LP fees $4.5341 + funding $0.0753 − hedge fees $0.2414 (193 trades); short 0.3491 vs LP 0.3677 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0076 (-0.017%, -0.4%/yr) | -0.017% | -0.4% | $45.00 (0.000%) | Hypercore reports 9.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0971 (0.216%, 5.5%/yr) | 0.216% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0795 (0.177%, 4.5%/yr) | 0.177% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.82% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0973 (0.216%, 5.5%/yr) | 0.216% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.61% realised 24h, HyperLend 7.82% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
