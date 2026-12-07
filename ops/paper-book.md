# Paper book, junior strategies

Marked 2026-12-07T04:55:21Z, 15.50 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.49 | $2.0773 (4.599%, 108.3%/yr) | -5.915% | -139.3% | $46.04 (1.932%) | in range -236040..-234020, 12 ranges, HYPE 62.75 |
| Nest ±20%, own rule | $43.63 | $1.4073 (3.127%, 73.6%/yr) | -3.036% | -71.5% | $45.87 (1.929%) | in range -237970..-233900, 3 ranges, HYPE 62.75 |
| Project X 0.05% ±10%, own rule | $42.76 | $4.4691 (9.931%, 233.8%/yr) | -4.983% | -117.3% | $45.88 (1.959%) | in range -236620..-234600, 11 ranges, HYPE 63.02 |
| Project X 0.05% ±20%, own rule | $44.54 | $2.3101 (5.134%, 120.9%/yr) | -1.019% | -24.0% | $45.88 (1.959%) | in range -237910..-233850, 3 ranges, HYPE 63.02 |
| Project X 0.3% ±10%, own rule | $44.53 | $5.8375 (12.972%, 305.4%/yr) | -1.044% | -24.6% | $45.93 (2.074%) | in range -236520..-234480, 9 ranges, HYPE 63.03 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.9230 (4.273%, 100.6%/yr) | -1.119% | -26.3% | $45.00 (0.000%) | LP fees $1.9656 + funding $0.0691 − hedge fees $0.1118 (142 trades); short 0.2425 vs LP 0.2108 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $4.7489 (10.553%, 248.5%/yr) | -1.185% | -27.9% | $45.00 (0.000%) | LP fees $4.9314 + funding $0.0804 − hedge fees $0.2629 (214 trades); short 0.2208 vs LP 0.1558 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0037 (-0.008%, -0.2%/yr) | -0.008% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1046 (0.232%, 5.5%/yr) | 0.232% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0866 (0.193%, 4.5%/yr) | 0.193% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1054 (0.234%, 5.5%/yr) | 0.234% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.03% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
