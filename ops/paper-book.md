# Paper book, junior strategies

Marked 2026-11-29T17:04:30Z, 8.01 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.48 | $0.8069 (1.787%, 81.4%/yr) | 0.695% | 31.7% | $47.02 (4.117%) | in range -235650..-233640, 4 ranges, HYPE 65.39 |
| Nest ±20%, own rule | $46.94 | $0.4330 (0.962%, 43.8%/yr) | 4.311% | 196.5% | $46.85 (4.118%) | in range -237550..-233480, 1 range, HYPE 65.39 |
| Project X 0.05% ±10%, own rule | $46.28 | $1.5236 (3.386%, 154.3%/yr) | 2.833% | 129.1% | $46.81 (4.013%) | in range -235680..-233660, 4 ranges, HYPE 65.52 |
| Project X 0.05% ±20%, own rule | $47.24 | $0.7621 (1.694%, 77.2%/yr) | 4.975% | 226.7% | $46.81 (4.013%) | in range -237510..-233440, 1 range, HYPE 65.52 |
| Project X 0.3% ±10%, own rule | $46.40 | $1.7171 (3.816%, 173.9%/yr) | 3.103% | 141.4% | $46.79 (3.979%) | in range -235620..-233580, 4 ranges, HYPE 65.34 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.90 | $0.6226 (1.384%, 63.1%/yr) | -0.213% | -9.7% | $45.00 (0.000%) | LP fees $0.6351 + funding $0.0306 − hedge fees $0.0430 (58 trades); short 0.2069 vs LP 0.2036 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.94 | $1.3531 (3.007%, 137.0%/yr) | -0.123% | -5.6% | $45.00 (0.000%) | LP fees $1.4214 + funding $0.0352 − hedge fees $0.1035 (95 trades); short 0.2818 vs LP 0.2818 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0006 (-0.001%, -0.1%/yr) | -0.001% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0403 (0.089%, 4.1%/yr) | 0.089% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0413 (0.092%, 4.2%/yr) | 0.092% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.89% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0411 (0.091%, 4.2%/yr) | 0.091% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.05% realised 24h, HyperLend 3.89% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
