# Paper book, junior strategies

Marked 2026-11-29T10:59:17Z, 7.76 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.68 | $0.7654 (1.695%, 79.8%/yr) | -3.294% | -155.0% | $45.53 (0.804%) | in range -235650..-233640, 4 ranges, HYPE 61.38 |
| Nest ±20%, own rule | $45.76 | $0.4109 (0.913%, 43.0%/yr) | 1.682% | 79.2% | $45.36 (0.799%) | in range -237550..-233480, 1 range, HYPE 61.38 |
| Project X 0.05% ±10%, own rule | $44.45 | $1.4621 (3.249%, 152.9%/yr) | -1.216% | -57.2% | $45.26 (0.577%) | in range -235680..-233660, 4 ranges, HYPE 61.35 |
| Project X 0.05% ±20%, own rule | $45.97 | $0.7134 (1.585%, 74.6%/yr) | 2.147% | 101.0% | $45.26 (0.577%) | in range -237510..-233440, 1 range, HYPE 61.35 |
| Project X 0.3% ±10%, own rule | $44.50 | $1.6396 (3.644%, 171.5%/yr) | -1.112% | -52.3% | $45.29 (0.636%) | in range -235620..-233580, 4 ranges, HYPE 61.29 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.93 | $0.5836 (1.297%, 61.0%/yr) | -0.160% | -7.5% | $45.00 (0.000%) | LP fees $0.5945 + funding $0.0292 − hedge fees $0.0400 (52 trades); short 0.2828 vs LP 0.2973 HYPE; lowest margin 35% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.98 | $1.2937 (2.875%, 135.3%/yr) | -0.050% | -2.4% | $45.00 (0.000%) | LP fees $1.3580 + funding $0.0330 − hedge fees $0.0973 (89 trades); short 0.4241 vs LP 0.4627 HYPE; lowest margin 30% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0009 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0390 (0.087%, 4.1%/yr) | 0.087% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0401 (0.089%, 4.2%/yr) | 0.089% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0399 (0.089%, 4.2%/yr) | 0.089% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.12% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
