# Paper book, junior strategies

Marked 2026-12-01T10:45:03Z, 9.75 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.22 | $1.5123 (3.348%, 125.4%/yr) | 4.561% | 170.8% | $48.69 (7.806%) | in range -235650..-233640, 4 ranges, HYPE 69.85 |
| Nest ±20%, own rule | $48.12 | $0.8088 (1.797%, 67.3%/yr) | 6.935% | 259.7% | $48.52 (7.812%) | in range -237550..-233480, 1 range, HYPE 69.85 |
| Project X 0.05% ±10%, own rule | $47.50 | $1.9156 (4.257%, 159.4%/yr) | 5.554% | 208.0% | $48.37 (7.493%) | in range -234910..-232900, 5 ranges, HYPE 69.74 |
| Project X 0.05% ±20%, own rule | $48.24 | $0.9748 (2.166%, 81.1%/yr) | 7.190% | 269.3% | $48.37 (7.493%) | in range -237510..-233440, 1 range, HYPE 69.74 |
| Project X 0.3% ±10%, own rule | $47.96 | $2.2649 (5.033%, 188.5%/yr) | 6.573% | 246.2% | $48.44 (7.634%) | in range -235620..-233580, 4 ranges, HYPE 69.76 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7914 (1.759%, 65.9%/yr) | -0.483% | -18.1% | $45.00 (0.000%) | LP fees $0.8124 + funding $0.0353 − hedge fees $0.0562 (80 trades); short 0.1251 vs LP 0.1184 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.90 | $1.7830 (3.962%, 148.4%/yr) | -0.224% | -8.4% | $45.00 (0.000%) | LP fees $1.8697 + funding $0.0410 − hedge fees $0.1278 (120 trades); short 0.1175 vs LP 0.1051 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0005 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0498 (0.111%, 4.1%/yr) | 0.111% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0499 (0.111%, 4.2%/yr) | 0.111% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 6.00% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0497 (0.110%, 4.1%/yr) | 0.110% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.80% realised 24h, HyperLend 6.00% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
