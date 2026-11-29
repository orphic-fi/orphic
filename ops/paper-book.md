# Paper book, junior strategies

Marked 2026-11-29T13:24:00Z, 7.86 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.79 | $0.7793 (1.725%, 80.2%/yr) | -0.830% | -38.6% | $46.38 (2.682%) | in range -235650..-233640, 4 ranges, HYPE 63.65 |
| Nest ±20%, own rule | $46.48 | $0.4183 (0.930%, 43.2%/yr) | 3.279% | 152.4% | $46.21 (2.680%) | in range -237550..-233480, 1 range, HYPE 63.65 |
| Project X 0.05% ±10%, own rule | $45.66 | $1.4897 (3.310%, 153.8%/yr) | 1.466% | 68.1% | $46.20 (2.660%) | in range -235680..-233660, 4 ranges, HYPE 63.87 |
| Project X 0.05% ±20%, own rule | $46.79 | $0.7381 (1.640%, 76.2%/yr) | 3.975% | 184.7% | $46.20 (2.660%) | in range -237510..-233440, 1 range, HYPE 63.87 |
| Project X 0.3% ±10%, own rule | $45.81 | $1.6785 (3.730%, 173.3%/yr) | 1.809% | 84.1% | $46.26 (2.793%) | in range -235620..-233580, 4 ranges, HYPE 63.90 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.90 | $0.6035 (1.341%, 62.3%/yr) | -0.226% | -10.5% | $45.00 (0.000%) | LP fees $0.6151 + funding $0.0298 − hedge fees $0.0414 (54 trades); short 0.2653 vs LP 0.2393 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.92 | $1.3238 (2.942%, 136.7%/yr) | -0.167% | -7.7% | $45.00 (0.000%) | LP fees $1.3898 + funding $0.0340 − hedge fees $0.1001 (91 trades); short 0.4004 vs LP 0.3439 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0019 (0.004%, 0.2%/yr) | 0.004% | 0.2% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0395 (0.088%, 4.1%/yr) | 0.088% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0406 (0.090%, 4.2%/yr) | 0.090% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0404 (0.090%, 4.2%/yr) | 0.090% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.08% realised 24h, HyperLend 3.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
