# Paper book, junior strategies

Marked 2026-12-01T08:42:56Z, 9.66 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.09 | $1.4995 (3.320%, 125.4%/yr) | 4.256% | 160.8% | $48.37 (7.107%) | in range -235650..-233640, 4 ranges, HYPE 69.01 |
| Nest ±20%, own rule | $48.00 | $0.8020 (1.782%, 67.3%/yr) | 6.664% | 251.8% | $48.20 (7.112%) | in range -237550..-233480, 1 range, HYPE 69.01 |
| Project X 0.05% ±10%, own rule | $47.41 | $1.8941 (4.209%, 159.0%/yr) | 5.364% | 202.7% | $48.07 (6.832%) | in range -235680..-233660, 4 ranges, HYPE 68.94 |
| Project X 0.05% ±20%, own rule | $48.11 | $0.9611 (2.136%, 80.7%/yr) | 6.903% | 260.8% | $48.07 (6.832%) | in range -237510..-233440, 1 range, HYPE 68.94 |
| Project X 0.3% ±10%, own rule | $47.79 | $2.2373 (4.972%, 187.8%/yr) | 6.192% | 233.9% | $48.07 (6.814%) | in range -235620..-233580, 4 ranges, HYPE 68.77 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7800 (1.733%, 65.5%/yr) | -0.490% | -18.5% | $45.00 (0.000%) | LP fees $0.8009 + funding $0.0350 − hedge fees $0.0559 (79 trades); short 0.1348 vs LP 0.1341 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.89 | $1.7609 (3.913%, 147.8%/yr) | -0.249% | -9.4% | $45.00 (0.000%) | LP fees $1.8471 + funding $0.0408 − hedge fees $0.1271 (118 trades); short 0.1397 vs LP 0.1438 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0007 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0490 (0.109%, 4.1%/yr) | 0.109% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0494 (0.110%, 4.1%/yr) | 0.110% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.59% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0492 (0.109%, 4.1%/yr) | 0.109% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.49% realised 24h, HyperLend 4.59% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
