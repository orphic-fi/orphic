# Paper book, junior strategies

Marked 2026-12-04T08:09:50Z, 12.64 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.75 | $1.8985 (4.204%, 121.4%/yr) | -3.122% | -90.2% | $46.04 (1.928%) | in range -236260..-234240, 8 ranges, HYPE 62.74 |
| Nest ±20%, own rule | $43.36 | $1.1363 (2.525%, 72.9%/yr) | -3.641% | -105.1% | $45.87 (1.925%) | in range -237970..-233900, 3 ranges, HYPE 62.74 |
| Project X 0.05% ±10%, own rule | $43.71 | $2.9779 (6.617%, 191.1%/yr) | -2.857% | -82.5% | $45.96 (2.137%) | in range -235650..-233630, 8 ranges, HYPE 63.24 |
| Project X 0.05% ±20%, own rule | $43.82 | $1.5386 (3.419%, 98.7%/yr) | -2.625% | -75.8% | $45.96 (2.137%) | in range -237910..-233850, 3 ranges, HYPE 63.24 |
| Project X 0.3% ±10%, own rule | $43.56 | $3.7194 (8.265%, 238.7%/yr) | -3.200% | -92.4% | $46.07 (2.380%) | in range -235620..-233520, 8 ranges, HYPE 63.40 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.52 | $1.2464 (2.770%, 80.0%/yr) | -1.072% | -31.0% | $45.00 (0.000%) | LP fees $1.2822 + funding $0.0503 − hedge fees $0.0861 (108 trades); short 0.1840 vs LP 0.2003 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.32 | $2.9433 (6.541%, 188.9%/yr) | -1.520% | -43.9% | $45.00 (0.000%) | LP fees $3.0827 + funding $0.0580 − hedge fees $0.1975 (163 trades); short 0.3357 vs LP 0.3657 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0144 (0.032%, 0.9%/yr) | 0.032% | 0.9% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0833 (0.185%, 5.3%/yr) | 0.185% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0674 (0.150%, 4.3%/yr) | 0.150% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0820 (0.182%, 5.3%/yr) | 0.182% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.12% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
