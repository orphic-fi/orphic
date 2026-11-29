# Paper book, junior strategies

Marked 2026-11-29T17:41:29Z, 8.04 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.65 | $0.8131 (1.800%, 81.8%/yr) | 1.076% | 48.9% | $47.21 (4.539%) | in range -235650..-233640, 4 ranges, HYPE 65.90 |
| Nest ±20%, own rule | $47.06 | $0.4363 (0.970%, 44.0%/yr) | 4.579% | 208.0% | $47.04 (4.540%) | in range -237550..-233480, 1 range, HYPE 65.90 |
| Project X 0.05% ±10%, own rule | $46.40 | $1.5296 (3.399%, 154.4%/yr) | 3.111% | 141.3% | $46.95 (4.339%) | in range -235680..-233660, 4 ranges, HYPE 65.91 |
| Project X 0.05% ±20%, own rule | $47.34 | $0.7668 (1.704%, 77.4%/yr) | 5.191% | 235.8% | $46.95 (4.339%) | in range -237510..-233440, 1 range, HYPE 65.91 |
| Project X 0.3% ±10%, own rule | $46.54 | $1.7273 (3.839%, 174.4%/yr) | 3.425% | 155.6% | $46.94 (4.316%) | in range -235620..-233580, 4 ranges, HYPE 65.74 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.90 | $0.6266 (1.392%, 63.2%/yr) | -0.215% | -9.8% | $45.00 (0.000%) | LP fees $0.6390 + funding $0.0306 − hedge fees $0.0430 (58 trades); short 0.2069 vs LP 0.1951 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.3615 (3.025%, 137.4%/yr) | -0.115% | -5.2% | $45.00 (0.000%) | LP fees $1.4298 + funding $0.0352 − hedge fees $0.1035 (95 trades); short 0.2818 vs LP 0.2645 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0004 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0404 (0.090%, 4.1%/yr) | 0.090% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0414 (0.092%, 4.2%/yr) | 0.092% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.88% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0412 (0.092%, 4.2%/yr) | 0.092% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.05% realised 24h, HyperLend 3.88% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
