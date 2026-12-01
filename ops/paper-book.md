# Paper book, junior strategies

Marked 2026-12-01T00:09:52Z, 9.30 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.68 | $1.3643 (3.021%, 118.5%/yr) | 3.346% | 131.3% | $47.86 (5.965%) | in range -235650..-233640, 4 ranges, HYPE 67.63 |
| Nest ±20%, own rule | $47.70 | $0.7300 (1.622%, 63.6%/yr) | 6.003% | 235.5% | $47.69 (5.969%) | in range -237550..-233480, 1 range, HYPE 67.63 |
| Project X 0.05% ±10%, own rule | $47.12 | $1.8218 (4.049%, 158.8%/yr) | 4.705% | 184.6% | $47.59 (5.759%) | in range -235680..-233660, 4 ranges, HYPE 67.63 |
| Project X 0.05% ±20%, own rule | $47.84 | $0.9195 (2.043%, 80.2%/yr) | 6.320% | 247.9% | $47.59 (5.759%) | in range -237510..-233440, 1 range, HYPE 67.63 |
| Project X 0.3% ±10%, own rule | $47.51 | $2.1531 (4.785%, 187.7%/yr) | 5.580% | 218.9% | $47.70 (5.994%) | in range -235620..-233580, 4 ranges, HYPE 67.78 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.81 | $0.7471 (1.660%, 65.1%/yr) | -0.420% | -16.5% | $45.00 (0.000%) | LP fees $0.7662 + funding $0.0341 − hedge fees $0.0532 (74 trades); short 0.1537 vs LP 0.1602 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.92 | $1.6954 (3.768%, 147.8%/yr) | -0.172% | -6.7% | $45.00 (0.000%) | LP fees $1.7783 + funding $0.0397 − hedge fees $0.1226 (113 trades); short 0.1828 vs LP 0.1830 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0006 (-0.001%, -0.1%/yr) | -0.001% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0465 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0475 (0.106%, 4.1%/yr) | 0.106% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.34% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0473 (0.105%, 4.1%/yr) | 0.105% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.84% realised 24h, HyperLend 4.34% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
