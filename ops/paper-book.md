# Paper book, junior strategies

Marked 2026-12-05T11:28:08Z, 13.78 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.83 | $2.0019 (4.432%, 117.4%/yr) | -7.373% | -195.4% | $43.81 (-2.990%) | in range -236650..-234640, 9 ranges, HYPE 56.79 |
| Nest ±20%, own rule | $41.67 | $1.2896 (2.866%, 75.9%/yr) | -7.392% | -195.9% | $43.65 (-3.000%) | in range -237970..-233900, 3 ranges, HYPE 56.79 |
| Project X 0.05% ±10%, own rule | $41.50 | $3.7868 (8.415%, 223.0%/yr) | -7.767% | -205.8% | $43.66 (-2.978%) | in range -236510..-234500, 9 ranges, HYPE 57.04 |
| Project X 0.05% ±20%, own rule | $42.29 | $1.9224 (4.272%, 113.2%/yr) | -6.024% | -159.6% | $43.66 (-2.978%) | in range -237910..-233850, 3 ranges, HYPE 57.04 |
| Project X 0.3% ±10%, own rule | $41.55 | $4.8941 (10.876%, 288.2%/yr) | -7.668% | -203.2% | $43.65 (-2.999%) | in range -236520..-234480, 9 ranges, HYPE 56.89 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.65 | $1.5858 (3.524%, 93.4%/yr) | -0.788% | -20.9% | $45.00 (0.000%) | LP fees $1.6222 + funding $0.0598 − hedge fees $0.0963 (121 trades); short 0.3539 vs LP 0.3571 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.63 | $3.9454 (8.768%, 232.3%/yr) | -0.820% | -21.7% | $45.00 (0.000%) | LP fees $4.1010 + funding $0.0707 − hedge fees $0.2263 (185 trades); short 0.4433 vs LP 0.4543 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0161 (-0.036%, -1.0%/yr) | -0.036% | -1.0% | $45.00 (0.000%) | Hypercore reports 8.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0930 (0.207%, 5.5%/yr) | 0.207% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0741 (0.165%, 4.4%/yr) | 0.165% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 10.50% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0919 (0.204%, 5.4%/yr) | 0.204% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.14% realised 24h, HyperLend 10.50% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
