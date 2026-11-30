# Paper book, junior strategies

Marked 2026-11-30T23:23:54Z, 9.27 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.57 | $1.3146 (2.911%, 114.6%/yr) | 3.115% | 122.6% | $47.77 (5.776%) | in range -235650..-233640, 4 ranges, HYPE 67.40 |
| Nest ±20%, own rule | $47.63 | $0.7035 (1.563%, 61.5%/yr) | 5.851% | 230.3% | $47.60 (5.779%) | in range -237550..-233480, 1 range, HYPE 67.40 |
| Project X 0.05% ±10%, own rule | $47.12 | $1.8158 (4.035%, 158.8%/yr) | 4.709% | 185.4% | $47.61 (5.790%) | in range -235680..-233660, 4 ranges, HYPE 67.67 |
| Project X 0.05% ±20%, own rule | $47.85 | $0.9167 (2.037%, 80.2%/yr) | 6.330% | 249.1% | $47.61 (5.790%) | in range -237510..-233440, 1 range, HYPE 67.67 |
| Project X 0.3% ±10%, own rule | $47.52 | $2.1522 (4.783%, 188.3%/yr) | 5.609% | 220.8% | $47.72 (6.048%) | in range -235620..-233580, 4 ranges, HYPE 67.84 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.82 | $0.7454 (1.656%, 65.2%/yr) | -0.406% | -16.0% | $45.00 (0.000%) | LP fees $0.7639 + funding $0.0338 − hedge fees $0.0523 (73 trades); short 0.1830 vs LP 0.1594 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.92 | $1.6961 (3.769%, 148.4%/yr) | -0.179% | -7.0% | $45.00 (0.000%) | LP fees $1.7775 + funding $0.0394 − hedge fees $0.1208 (112 trades); short 0.2406 vs LP 0.1804 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0005 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0463 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0474 (0.105%, 4.1%/yr) | 0.105% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.34% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0472 (0.105%, 4.1%/yr) | 0.105% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.84% realised 24h, HyperLend 4.34% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
