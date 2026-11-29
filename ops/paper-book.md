# Paper book, junior strategies

Marked 2026-11-29T16:18:34Z, 7.98 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.26 | $0.7997 (1.771%, 81.0%/yr) | 0.217% | 9.9% | $46.80 (3.627%) | in range -235650..-233640, 4 ranges, HYPE 64.80 |
| Nest ±20%, own rule | $46.79 | $0.4291 (0.954%, 43.6%/yr) | 3.981% | 182.2% | $46.63 (3.627%) | in range -237550..-233480, 1 range, HYPE 64.80 |
| Project X 0.05% ±10%, own rule | $46.07 | $1.5169 (3.371%, 154.2%/yr) | 2.379% | 108.8% | $46.58 (3.514%) | in range -235680..-233660, 4 ranges, HYPE 64.91 |
| Project X 0.05% ±20%, own rule | $47.08 | $0.7562 (1.680%, 76.9%/yr) | 4.631% | 211.9% | $46.58 (3.514%) | in range -237510..-233440, 1 range, HYPE 64.91 |
| Project X 0.3% ±10%, own rule | $46.22 | $1.7106 (3.801%, 173.9%/yr) | 2.720% | 124.4% | $46.62 (3.591%) | in range -235620..-233580, 4 ranges, HYPE 64.87 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.91 | $0.6178 (1.373%, 62.8%/yr) | -0.210% | -9.6% | $45.00 (0.000%) | LP fees $0.6301 + funding $0.0304 − hedge fees $0.0427 (57 trades); short 0.2179 vs LP 0.2166 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.3482 (2.996%, 137.1%/yr) | -0.116% | -5.3% | $45.00 (0.000%) | LP fees $1.4161 + funding $0.0349 − hedge fees $0.1028 (94 trades); short 0.3062 vs LP 0.3019 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0007 (-0.001%, -0.1%/yr) | -0.001% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0401 (0.089%, 4.1%/yr) | 0.089% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0412 (0.092%, 4.2%/yr) | 0.092% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.92% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0410 (0.091%, 4.2%/yr) | 0.091% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.05% realised 24h, HyperLend 3.92% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
