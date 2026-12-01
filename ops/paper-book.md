# Paper book, junior strategies

Marked 2026-12-01T09:28:53Z, 9.69 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.14 | $1.5031 (3.328%, 125.3%/yr) | 4.381% | 165.0% | $48.50 (7.381%) | in range -235650..-233640, 4 ranges, HYPE 69.34 |
| Nest ±20%, own rule | $48.05 | $0.8039 (1.786%, 67.3%/yr) | 6.773% | 255.0% | $48.32 (7.386%) | in range -237550..-233480, 1 range, HYPE 69.34 |
| Project X 0.05% ±10%, own rule | $47.46 | $1.9016 (4.226%, 159.1%/yr) | 5.471% | 206.0% | $48.19 (7.082%) | in range -235680..-233660, 4 ranges, HYPE 69.24 |
| Project X 0.05% ±20%, own rule | $48.16 | $0.9661 (2.147%, 80.8%/yr) | 7.015% | 264.2% | $48.19 (7.082%) | in range -237510..-233440, 1 range, HYPE 69.24 |
| Project X 0.3% ±10%, own rule | $47.86 | $2.2469 (4.993%, 188.0%/yr) | 6.360% | 239.5% | $48.22 (7.157%) | in range -235620..-233580, 4 ranges, HYPE 69.18 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7843 (1.743%, 65.6%/yr) | -0.487% | -18.3% | $45.00 (0.000%) | LP fees $0.8051 + funding $0.0351 − hedge fees $0.0559 (79 trades); short 0.1348 vs LP 0.1281 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.89 | $1.7686 (3.930%, 148.0%/yr) | -0.239% | -9.0% | $45.00 (0.000%) | LP fees $1.8550 + funding $0.0409 − hedge fees $0.1273 (119 trades); short 0.1321 vs LP 0.1275 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0008 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0493 (0.110%, 4.1%/yr) | 0.110% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0495 (0.110%, 4.1%/yr) | 0.110% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0493 (0.110%, 4.1%/yr) | 0.110% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.63% realised 24h, HyperLend 4.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
