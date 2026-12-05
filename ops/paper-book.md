# Paper book, junior strategies

Marked 2026-12-05T10:27:17Z, 13.73 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.14 | $1.9809 (4.386%, 116.6%/yr) | -6.701% | -178.1% | $44.12 (-2.322%) | in range -236650..-234640, 9 ranges, HYPE 57.60 |
| Nest ±20%, own rule | $41.97 | $1.2777 (2.839%, 75.5%/yr) | -6.731% | -178.9% | $43.95 (-2.332%) | in range -237970..-233900, 3 ranges, HYPE 57.60 |
| Project X 0.05% ±10%, own rule | $41.76 | $3.7158 (8.257%, 219.5%/yr) | -7.206% | -191.5% | $43.91 (-2.426%) | in range -236510..-234500, 9 ranges, HYPE 57.71 |
| Project X 0.05% ±20%, own rule | $42.52 | $1.8900 (4.200%, 111.6%/yr) | -5.519% | -146.7% | $43.91 (-2.426%) | in range -237910..-233850, 3 ranges, HYPE 57.71 |
| Project X 0.3% ±10%, own rule | $41.90 | $4.7846 (10.632%, 282.6%/yr) | -6.888% | -183.1% | $44.01 (-2.207%) | in range -236520..-234480, 9 ranges, HYPE 57.85 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.62 | $1.5575 (3.461%, 92.0%/yr) | -0.835% | -22.2% | $45.00 (0.000%) | LP fees $1.5935 + funding $0.0596 − hedge fees $0.0956 (120 trades); short 0.3278 vs LP 0.3391 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.56 | $3.8503 (8.556%, 227.4%/yr) | -0.976% | -25.9% | $45.00 (0.000%) | LP fees $4.0046 + funding $0.0705 − hedge fees $0.2248 (184 trades); short 0.3841 vs LP 0.4026 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0187 (-0.042%, -1.1%/yr) | -0.042% | -1.1% | $45.00 (0.000%) | Hypercore reports 8.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0926 (0.206%, 5.5%/yr) | 0.206% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0737 (0.164%, 4.4%/yr) | 0.164% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 9.25% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0914 (0.203%, 5.4%/yr) | 0.203% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.00% realised 24h, HyperLend 9.25% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
