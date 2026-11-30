# Paper book, junior strategies

Marked 2026-11-30T02:59:22Z, 8.42 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.84 | $0.9701 (2.148%, 93.1%/yr) | 1.506% | 65.3% | $47.26 (4.634%) | in range -235650..-233640, 4 ranges, HYPE 66.02 |
| Nest ±20%, own rule | $47.17 | $0.5199 (1.155%, 50.1%/yr) | 4.821% | 208.9% | $47.09 (4.635%) | in range -237550..-233480, 1 range, HYPE 66.02 |
| Project X 0.05% ±10%, own rule | $46.54 | $1.6181 (3.596%, 155.8%/yr) | 3.420% | 148.2% | $47.02 (4.485%) | in range -235680..-233660, 4 ranges, HYPE 66.09 |
| Project X 0.05% ±20%, own rule | $47.42 | $0.8116 (1.803%, 78.2%/yr) | 5.379% | 233.1% | $47.02 (4.485%) | in range -237510..-233440, 1 range, HYPE 66.09 |
| Project X 0.3% ±10%, own rule | $46.75 | $1.8605 (4.135%, 179.2%/yr) | 3.882% | 168.2% | $47.03 (4.507%) | in range -235620..-233580, 4 ranges, HYPE 65.98 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.83 | $0.6617 (1.470%, 63.7%/yr) | -0.377% | -16.3% | $45.00 (0.000%) | LP fees $0.6763 + funding $0.0321 − hedge fees $0.0468 (63 trades); short 0.2203 vs LP 0.1917 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.88 | $1.4654 (3.257%, 141.1%/yr) | -0.267% | -11.6% | $45.00 (0.000%) | LP fees $1.5388 + funding $0.0373 − hedge fees $0.1106 (101 trades); short 0.2999 vs LP 0.2555 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0012 (-0.003%, -0.1%/yr) | -0.003% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0423 (0.094%, 4.1%/yr) | 0.094% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0433 (0.096%, 4.2%/yr) | 0.096% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.94% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0431 (0.096%, 4.1%/yr) | 0.096% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.01% realised 24h, HyperLend 3.94% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
