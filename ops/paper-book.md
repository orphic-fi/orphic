# Paper book, junior strategies

Marked 2026-11-30T19:40:59Z, 9.12 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.52 | $1.2200 (2.701%, 108.1%/yr) | 0.780% | 31.2% | $46.63 (3.254%) | in range -235650..-233640, 4 ranges, HYPE 64.35 |
| Nest ±20%, own rule | $46.90 | $0.6531 (1.451%, 58.1%/yr) | 4.221% | 169.0% | $46.46 (3.253%) | in range -237550..-233480, 1 range, HYPE 64.35 |
| Project X 0.05% ±10%, own rule | $46.08 | $1.7611 (3.913%, 156.7%/yr) | 2.402% | 96.1% | $46.34 (2.978%) | in range -235680..-233660, 4 ranges, HYPE 64.26 |
| Project X 0.05% ±20%, own rule | $47.03 | $0.8746 (1.944%, 77.8%/yr) | 4.515% | 180.7% | $46.34 (2.978%) | in range -237510..-233440, 1 range, HYPE 64.26 |
| Project X 0.3% ±10%, own rule | $46.40 | $2.0692 (4.598%, 184.1%/yr) | 3.109% | 124.4% | $46.44 (3.190%) | in range -235620..-233580, 4 ranges, HYPE 64.38 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.84 | $0.7111 (1.580%, 63.3%/yr) | -0.353% | -14.1% | $45.00 (0.000%) | LP fees $0.7288 + funding $0.0332 − hedge fees $0.0509 (71 trades); short 0.2277 vs LP 0.2316 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.96 | $1.6307 (3.624%, 145.1%/yr) | -0.092% | -3.7% | $45.00 (0.000%) | LP fees $1.7096 + funding $0.0386 − hedge fees $0.1174 (108 trades); short 0.3222 vs LP 0.3253 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0007 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0456 (0.101%, 4.1%/yr) | 0.101% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0466 (0.104%, 4.1%/yr) | 0.104% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0464 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.88% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
