# Paper book, junior strategies

Marked 2026-12-05T12:29:32Z, 13.82 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.42 | $2.0089 (4.448%, 117.5%/yr) | -8.281% | -218.7% | $43.47 (-3.744%) | in range -236650..-234640, 9 ranges, HYPE 55.88 |
| Nest ±20%, own rule | $41.30 | $1.2936 (2.875%, 75.9%/yr) | -8.213% | -217.0% | $43.31 (-3.756%) | in range -237970..-233900, 3 ranges, HYPE 55.88 |
| Project X 0.05% ±10%, own rule | $40.96 | $3.8151 (8.478%, 223.9%/yr) | -8.976% | -237.1% | $43.26 (-3.858%) | in range -236510..-234500, 9 ranges, HYPE 55.97 |
| Project X 0.05% ±20%, own rule | $41.86 | $1.9323 (4.294%, 113.4%/yr) | -6.983% | -184.4% | $43.26 (-3.858%) | in range -237910..-233850, 3 ranges, HYPE 55.97 |
| Project X 0.3% ±10%, own rule | $41.12 | $4.9377 (10.973%, 289.8%/yr) | -8.625% | -227.8% | $43.32 (-3.729%) | in range -236520..-234480, 9 ranges, HYPE 56.01 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.64 | $1.5948 (3.544%, 93.6%/yr) | -0.798% | -21.1% | $45.00 (0.000%) | LP fees $1.6310 + funding $0.0601 − hedge fees $0.0963 (121 trades); short 0.3539 vs LP 0.3863 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.64 | $3.9841 (8.854%, 233.9%/yr) | -0.791% | -20.9% | $45.00 (0.000%) | LP fees $4.1394 + funding $0.0710 − hedge fees $0.2263 (185 trades); short 0.4433 vs LP 0.5027 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0169 (-0.037%, -1.0%/yr) | -0.037% | -1.0% | $45.00 (0.000%) | Hypercore reports 8.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0934 (0.208%, 5.5%/yr) | 0.208% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0746 (0.166%, 4.4%/yr) | 0.166% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 9.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0924 (0.205%, 5.4%/yr) | 0.205% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.24% realised 24h, HyperLend 9.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
