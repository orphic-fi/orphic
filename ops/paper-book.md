# Paper book, junior strategies

Marked 2026-12-05T10:11:55Z, 13.72 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.37 | $1.9801 (4.384%, 116.6%/yr) | -6.177% | -164.3% | $44.36 (-1.780%) | in range -236650..-234640, 9 ranges, HYPE 58.25 |
| Nest ±20%, own rule | $42.21 | $1.2772 (2.838%, 75.5%/yr) | -6.205% | -165.0% | $44.20 (-1.788%) | in range -237970..-233900, 3 ranges, HYPE 58.25 |
| Project X 0.05% ±10%, own rule | $42.07 | $3.7146 (8.255%, 219.6%/yr) | -6.502% | -172.9% | $44.18 (-1.831%) | in range -236510..-234500, 9 ranges, HYPE 58.43 |
| Project X 0.05% ±20%, own rule | $42.78 | $1.8920 (4.205%, 111.8%/yr) | -4.927% | -131.0% | $44.18 (-1.831%) | in range -237910..-233850, 3 ranges, HYPE 58.43 |
| Project X 0.3% ±10%, own rule | $42.14 | $4.7820 (10.627%, 282.6%/yr) | -6.365% | -169.3% | $44.21 (-1.755%) | in range -236520..-234480, 9 ranges, HYPE 58.40 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.62 | $1.5593 (3.465%, 92.2%/yr) | -0.836% | -22.2% | $45.00 (0.000%) | LP fees $1.5953 + funding $0.0596 − hedge fees $0.0956 (120 trades); short 0.3278 vs LP 0.3202 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.56 | $3.8480 (8.551%, 227.4%/yr) | -0.982% | -26.1% | $45.00 (0.000%) | LP fees $4.0023 + funding $0.0705 − hedge fees $0.2248 (184 trades); short 0.3841 vs LP 0.3742 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0187 (-0.041%, -1.1%/yr) | -0.041% | -1.1% | $45.00 (0.000%) | Hypercore reports 8.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0924 (0.205%, 5.5%/yr) | 0.205% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0735 (0.163%, 4.3%/yr) | 0.163% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 9.94% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0913 (0.203%, 5.4%/yr) | 0.203% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 6.93% realised 24h, HyperLend 9.94% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
