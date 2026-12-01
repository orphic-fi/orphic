# Paper book, junior strategies

Marked 2026-12-01T11:46:42Z, 9.79 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.27 | $1.5213 (3.368%, 125.6%/yr) | 4.666% | 174.0% | $48.91 (8.285%) | in range -234850..-232840, 5 ranges, HYPE 70.43 |
| Nest ±20%, own rule | $48.03 | $0.8136 (1.808%, 67.4%/yr) | 6.733% | 251.1% | $48.73 (8.292%) | in range -235920..-231850, 2 ranges, HYPE 70.43 |
| Project X 0.05% ±10%, own rule | $47.71 | $1.9249 (4.277%, 159.5%/yr) | 6.015% | 224.3% | $48.59 (7.983%) | in range -234910..-232900, 5 ranges, HYPE 70.33 |
| Project X 0.05% ±20%, own rule | $48.32 | $0.9837 (2.186%, 81.5%/yr) | 7.379% | 275.1% | $48.59 (7.983%) | in range -237510..-233440, 1 range, HYPE 70.33 |
| Project X 0.3% ±10%, own rule | $48.04 | $2.2783 (5.063%, 188.8%/yr) | 6.755% | 251.9% | $48.67 (8.156%) | in range -234840..-232800, 5 ranges, HYPE 70.39 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7986 (1.775%, 66.2%/yr) | -0.482% | -18.0% | $45.00 (0.000%) | LP fees $0.8198 + funding $0.0354 − hedge fees $0.0565 (81 trades); short 0.1157 vs LP 0.1069 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.89 | $1.7885 (3.974%, 148.2%/yr) | -0.236% | -8.8% | $45.00 (0.000%) | LP fees $1.8807 + funding $0.0411 − hedge fees $0.1333 (122 trades); short 0.2658 vs LP 0.2656 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0008 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0501 (0.111%, 4.2%/yr) | 0.111% | 4.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0502 (0.112%, 4.2%/yr) | 0.112% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.92% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0500 (0.111%, 4.1%/yr) | 0.111% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.93% realised 24h, HyperLend 5.92% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
