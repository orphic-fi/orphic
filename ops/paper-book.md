# Paper book, junior strategies

Marked 2026-12-05T13:15:22Z, 13.85 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.18 | $2.0458 (4.530%, 119.4%/yr) | -8.819% | -232.4% | $43.26 (-4.212%) | in range -237250..-235240, 10 ranges, HYPE 55.31 |
| Nest ±20%, own rule | $41.08 | $1.3152 (2.923%, 77.0%/yr) | -8.709% | -229.5% | $43.10 (-4.225%) | in range -237970..-233900, 3 ranges, HYPE 55.31 |
| Project X 0.05% ±10%, own rule | $40.47 | $3.8714 (8.603%, 226.7%/yr) | -10.076% | -265.5% | $43.07 (-4.299%) | in range -237380..-235360, 10 ranges, HYPE 55.43 |
| Project X 0.05% ±20%, own rule | $41.65 | $1.9600 (4.356%, 114.8%/yr) | -7.442% | -196.1% | $43.07 (-4.299%) | in range -237910..-233850, 3 ranges, HYPE 55.43 |
| Project X 0.3% ±10%, own rule | $40.92 | $5.0349 (11.189%, 294.9%/yr) | -9.057% | -238.7% | $43.13 (-4.145%) | in range -236520..-234480, 9 ranges, HYPE 55.50 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.63 | $1.6182 (3.596%, 94.8%/yr) | -0.826% | -21.8% | $45.00 (0.000%) | LP fees $1.6555 + funding $0.0603 − hedge fees $0.0977 (122 trades); short 0.4101 vs LP 0.4014 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.66 | $4.0674 (9.039%, 238.2%/yr) | -0.745% | -19.6% | $45.00 (0.000%) | LP fees $4.2250 + funding $0.0713 − hedge fees $0.2289 (186 trades); short 0.5468 vs LP 0.5313 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0125 (-0.028%, -0.7%/yr) | -0.028% | -0.7% | $45.00 (0.000%) | Hypercore reports 8.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0937 (0.208%, 5.5%/yr) | 0.208% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0750 (0.167%, 4.4%/yr) | 0.167% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 9.16% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0928 (0.206%, 5.4%/yr) | 0.206% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.34% realised 24h, HyperLend 9.16% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
