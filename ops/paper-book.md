# Paper book, junior strategies

Marked 2026-11-30T21:47:44Z, 9.21 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.84 | $1.2384 (2.742%, 108.7%/yr) | 1.491% | 59.1% | $46.94 (3.932%) | in range -235650..-233640, 4 ranges, HYPE 65.17 |
| Nest ±20%, own rule | $47.12 | $0.6629 (1.473%, 58.4%/yr) | 4.703% | 186.5% | $46.77 (3.932%) | in range -237550..-233480, 1 range, HYPE 65.17 |
| Project X 0.05% ±10%, own rule | $46.42 | $1.7825 (3.961%, 157.0%/yr) | 3.162% | 125.4% | $46.68 (3.728%) | in range -235680..-233660, 4 ranges, HYPE 65.17 |
| Project X 0.05% ±20%, own rule | $47.28 | $0.8892 (1.976%, 78.3%/yr) | 5.071% | 201.1% | $46.68 (3.728%) | in range -237510..-233440, 1 range, HYPE 65.17 |
| Project X 0.3% ±10%, own rule | $46.67 | $2.0960 (4.658%, 184.7%/yr) | 3.716% | 147.3% | $46.68 (3.735%) | in range -235620..-233580, 4 ranges, HYPE 65.04 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.84 | $0.7235 (1.608%, 63.7%/yr) | -0.350% | -13.9% | $45.00 (0.000%) | LP fees $0.7410 + funding $0.0334 − hedge fees $0.0509 (71 trades); short 0.2277 vs LP 0.2118 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.96 | $1.6515 (3.670%, 145.5%/yr) | -0.090% | -3.5% | $45.00 (0.000%) | LP fees $1.7315 + funding $0.0389 − hedge fees $0.1189 (110 trades); short 0.3068 vs LP 0.2968 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0009 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0460 (0.102%, 4.1%/yr) | 0.102% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0470 (0.105%, 4.1%/yr) | 0.105% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 3.98% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0468 (0.104%, 4.1%/yr) | 0.104% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.84% realised 24h, HyperLend 3.98% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
