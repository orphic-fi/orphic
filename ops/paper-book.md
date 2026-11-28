# Paper book, junior strategies

Marked 2026-11-28T20:58:29Z, 7.17 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.20 | $0.6954 (1.540%, 78.4%/yr) | -2.136% | -108.7% | $45.96 (1.761%) | in range -235650..-233640, 4 ranges, HYPE 62.54 |
| Nest ±20%, own rule | $46.10 | $0.3736 (0.830%, 42.3%/yr) | 2.444% | 124.4% | $45.79 (1.757%) | in range -237550..-233480, 1 range, HYPE 62.54 |
| Project X 0.05% ±10%, own rule | $44.92 | $1.4071 (3.127%, 159.1%/yr) | -0.188% | -9.6% | $45.64 (1.416%) | in range -235680..-233660, 4 ranges, HYPE 62.37 |
| Project X 0.05% ±20%, own rule | $46.29 | $0.6905 (1.534%, 78.1%/yr) | 2.857% | 145.4% | $45.64 (1.416%) | in range -237510..-233440, 1 range, HYPE 62.37 |
| Project X 0.3% ±10%, own rule | $45.04 | $1.5721 (3.494%, 177.8%/yr) | 0.088% | 4.5% | $45.71 (1.584%) | in range -235620..-233580, 4 ranges, HYPE 62.44 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.93 | $0.5643 (1.254%, 63.8%/yr) | -0.150% | -7.6% | $45.00 (0.000%) | LP fees $0.5754 + funding $0.0277 − hedge fees $0.0388 (50 trades); short 0.2663 vs LP 0.2733 HYPE; lowest margin 35% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.97 | $1.2385 (2.752%, 140.1%/yr) | -0.060% | -3.1% | $45.00 (0.000%) | LP fees $1.3027 + funding $0.0308 − hedge fees $0.0950 (87 trades); short 0.4057 vs LP 0.4090 HYPE; lowest margin 30% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0005 (-0.001%, -0.1%/yr) | -0.001% | -0.1% | $45.00 (0.000%) | Hypercore reports 14.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0361 (0.080%, 4.1%/yr) | 0.080% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0374 (0.083%, 4.2%/yr) | 0.083% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.86% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0372 (0.083%, 4.2%/yr) | 0.083% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.25% realised 24h, HyperLend 3.86% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
