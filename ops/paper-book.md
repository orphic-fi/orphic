# Paper book, junior strategies

Marked 2026-11-29T16:33:53Z, 7.99 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.42 | $0.8024 (1.777%, 81.2%/yr) | 0.556% | 25.4% | $46.96 (3.976%) | in range -235650..-233640, 4 ranges, HYPE 65.22 |
| Nest ±20%, own rule | $46.90 | $0.4306 (0.957%, 43.7%/yr) | 4.215% | 192.6% | $46.79 (3.976%) | in range -237550..-233480, 1 range, HYPE 65.22 |
| Project X 0.05% ±10%, own rule | $46.20 | $1.5203 (3.379%, 154.4%/yr) | 2.662% | 121.6% | $46.72 (3.821%) | in range -235680..-233660, 4 ranges, HYPE 65.28 |
| Project X 0.05% ±20%, own rule | $47.18 | $0.7595 (1.688%, 77.1%/yr) | 4.845% | 221.4% | $46.72 (3.821%) | in range -237510..-233440, 1 range, HYPE 65.28 |
| Project X 0.3% ±10%, own rule | $46.39 | $1.7169 (3.815%, 174.3%/yr) | 3.091% | 141.2% | $46.78 (3.966%) | in range -235620..-233580, 4 ranges, HYPE 65.32 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.90 | $0.6206 (1.379%, 63.0%/yr) | -0.212% | -9.7% | $45.00 (0.000%) | LP fees $0.6329 + funding $0.0304 − hedge fees $0.0427 (57 trades); short 0.2179 vs LP 0.2086 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.3534 (3.007%, 137.4%/yr) | -0.121% | -5.5% | $45.00 (0.000%) | LP fees $1.4212 + funding $0.0349 − hedge fees $0.1028 (94 trades); short 0.3062 vs LP 0.2824 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0006 (-0.001%, -0.1%/yr) | -0.001% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0402 (0.089%, 4.1%/yr) | 0.089% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0412 (0.092%, 4.2%/yr) | 0.092% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.92% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0410 (0.091%, 4.2%/yr) | 0.091% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.08% realised 24h, HyperLend 3.92% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
