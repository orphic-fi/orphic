# Paper book, junior strategies

Marked 2026-12-01T06:10:16Z, 9.56 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.14 | $1.4888 (3.297%, 125.9%/yr) | 4.375% | 167.1% | $48.53 (7.445%) | in range -235650..-233640, 4 ranges, HYPE 69.42 |
| Nest ±20%, own rule | $48.05 | $0.7963 (1.770%, 67.6%/yr) | 6.780% | 259.0% | $48.35 (7.450%) | in range -237550..-233480, 1 range, HYPE 69.42 |
| Project X 0.05% ±10%, own rule | $47.45 | $1.8821 (4.182%, 159.8%/yr) | 5.454% | 208.4% | $48.22 (7.163%) | in range -235680..-233660, 4 ranges, HYPE 69.34 |
| Project X 0.05% ±20%, own rule | $48.16 | $0.9569 (2.126%, 81.2%/yr) | 7.026% | 268.4% | $48.22 (7.163%) | in range -237510..-233440, 1 range, HYPE 69.34 |
| Project X 0.3% ±10%, own rule | $47.88 | $2.2298 (4.955%, 189.3%/yr) | 6.407% | 244.8% | $48.32 (7.380%) | in range -235620..-233580, 4 ranges, HYPE 69.45 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7767 (1.726%, 65.9%/yr) | -0.493% | -18.8% | $45.00 (0.000%) | LP fees $0.7974 + funding $0.0348 − hedge fees $0.0555 (78 trades); short 0.1208 vs LP 0.1261 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.88 | $1.7551 (3.900%, 149.0%/yr) | -0.261% | -10.0% | $45.00 (0.000%) | LP fees $1.8410 + funding $0.0406 − hedge fees $0.1265 (117 trades); short 0.1214 vs LP 0.1168 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0011 (-0.003%, -0.1%/yr) | -0.003% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0478 (0.106%, 4.1%/yr) | 0.106% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0488 (0.108%, 4.1%/yr) | 0.108% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 3.90% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0486 (0.108%, 4.1%/yr) | 0.108% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.91% realised 24h, HyperLend 3.90% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
