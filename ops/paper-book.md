# Paper book, junior strategies

Marked 2026-11-30T19:10:18Z, 9.10 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.60 | $1.2177 (2.696%, 108.2%/yr) | 0.959% | 38.5% | $46.71 (3.434%) | in range -235650..-233640, 4 ranges, HYPE 64.56 |
| Nest ±20%, own rule | $46.95 | $0.6518 (1.449%, 58.1%/yr) | 4.344% | 174.3% | $46.54 (3.433%) | in range -237550..-233480, 1 range, HYPE 64.56 |
| Project X 0.05% ±10%, own rule | $46.16 | $1.7588 (3.908%, 156.8%/yr) | 2.569% | 103.1% | $46.42 (3.151%) | in range -235680..-233660, 4 ranges, HYPE 64.47 |
| Project X 0.05% ±20%, own rule | $47.09 | $0.8744 (1.943%, 78.0%/yr) | 4.639% | 186.1% | $46.42 (3.151%) | in range -237510..-233440, 1 range, HYPE 64.47 |
| Project X 0.3% ±10%, own rule | $46.45 | $2.0683 (4.596%, 184.4%/yr) | 3.220% | 129.2% | $46.48 (3.299%) | in range -235620..-233580, 4 ranges, HYPE 64.51 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.84 | $0.7109 (1.580%, 63.4%/yr) | -0.356% | -14.3% | $45.00 (0.000%) | LP fees $0.7286 + funding $0.0332 − hedge fees $0.0509 (71 trades); short 0.2277 vs LP 0.2270 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.96 | $1.6300 (3.622%, 145.3%/yr) | -0.095% | -3.8% | $45.00 (0.000%) | LP fees $1.7088 + funding $0.0386 − hedge fees $0.1174 (108 trades); short 0.3222 vs LP 0.3195 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0009 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0455 (0.101%, 4.1%/yr) | 0.101% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0465 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0463 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.84% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
