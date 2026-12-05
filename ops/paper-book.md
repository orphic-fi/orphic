# Paper book, junior strategies

Marked 2026-12-05T12:59:49Z, 13.84 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.03 | $2.0266 (4.487%, 118.3%/yr) | -9.151% | -241.3% | $43.17 (-4.413%) | in range -236650..-234640, 9 ranges, HYPE 55.07 |
| Nest ±20%, own rule | $40.96 | $1.3039 (2.898%, 76.4%/yr) | -8.974% | -236.7% | $43.01 (-4.425%) | in range -237970..-233900, 3 ranges, HYPE 55.07 |
| Project X 0.05% ±10%, own rule | $40.52 | $3.8499 (8.555%, 225.6%/yr) | -9.951% | -262.4% | $42.97 (-4.514%) | in range -236510..-234500, 9 ranges, HYPE 55.17 |
| Project X 0.05% ±20%, own rule | $41.52 | $1.9465 (4.326%, 114.1%/yr) | -7.734% | -204.0% | $42.97 (-4.514%) | in range -237910..-233850, 3 ranges, HYPE 55.17 |
| Project X 0.3% ±10%, own rule | $40.70 | $4.9944 (11.099%, 292.7%/yr) | -9.559% | -252.1% | $43.02 (-4.398%) | in range -236520..-234480, 9 ranges, HYPE 55.20 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.62 | $1.6074 (3.572%, 94.2%/yr) | -0.838% | -22.1% | $45.00 (0.000%) | LP fees $1.6435 + funding $0.0601 − hedge fees $0.0963 (121 trades); short 0.3539 vs LP 0.4086 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.63 | $4.0340 (8.964%, 236.4%/yr) | -0.815% | -21.5% | $45.00 (0.000%) | LP fees $4.1892 + funding $0.0710 − hedge fees $0.2263 (185 trades); short 0.4433 vs LP 0.5481 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0129 (-0.029%, -0.8%/yr) | -0.029% | -0.8% | $45.00 (0.000%) | Hypercore reports 8.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0936 (0.208%, 5.5%/yr) | 0.208% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0748 (0.166%, 4.4%/yr) | 0.166% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 9.67% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0926 (0.206%, 5.4%/yr) | 0.206% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.27% realised 24h, HyperLend 9.67% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
