# Paper book, junior strategies

Marked 2026-12-05T21:07:32Z, 14.18 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.20 | $2.0539 (4.548%, 117.1%/yr) | -6.562% | -168.9% | $44.64 (-1.157%) | in range -237250..-235240, 10 ranges, HYPE 59.01 |
| Nest ±20%, own rule | $42.54 | $1.3536 (3.008%, 77.4%/yr) | -5.465% | -140.7% | $44.48 (-1.165%) | in range -237970..-233900, 3 ranges, HYPE 59.01 |
| Project X 0.05% ±10%, own rule | $41.46 | $4.0751 (9.056%, 233.1%/yr) | -7.862% | -202.4% | $44.44 (-1.250%) | in range -236620..-234600, 11 ranges, HYPE 59.13 |
| Project X 0.05% ±20%, own rule | $43.22 | $2.0860 (4.636%, 119.3%/yr) | -3.954% | -101.8% | $44.44 (-1.250%) | in range -237910..-233850, 3 ranges, HYPE 59.13 |
| Project X 0.3% ±10%, own rule | $43.04 | $5.3518 (11.893%, 306.2%/yr) | -4.346% | -111.9% | $44.53 (-1.046%) | in range -236520..-234480, 9 ranges, HYPE 59.25 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.7288 (3.842%, 98.9%/yr) | -1.014% | -26.1% | $45.00 (0.000%) | LP fees $1.7671 + funding $0.0633 − hedge fees $0.1016 (125 trades); short 0.3006 vs LP 0.3036 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.57 | $4.3398 (9.644%, 248.3%/yr) | -0.962% | -24.8% | $45.00 (0.000%) | LP fees $4.5039 + funding $0.0749 − hedge fees $0.2390 (191 trades); short 0.3421 vs LP 0.3347 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0076 (-0.017%, -0.4%/yr) | -0.017% | -0.4% | $45.00 (0.000%) | Hypercore reports 9.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0965 (0.214%, 5.5%/yr) | 0.214% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0783 (0.174%, 4.5%/yr) | 0.174% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 9.07% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0961 (0.214%, 5.5%/yr) | 0.214% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.78% realised 24h, HyperLend 9.07% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
