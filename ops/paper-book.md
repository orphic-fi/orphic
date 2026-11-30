# Paper book, junior strategies

Marked 2026-11-30T23:54:33Z, 9.29 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.63 | $1.3450 (2.978%, 117.0%/yr) | 3.240% | 127.2% | $47.81 (5.864%) | in range -235650..-233640, 4 ranges, HYPE 67.50 |
| Nest ±20%, own rule | $47.67 | $0.7197 (1.599%, 62.8%/yr) | 5.931% | 232.9% | $47.64 (5.867%) | in range -237550..-233480, 1 range, HYPE 67.50 |
| Project X 0.05% ±10%, own rule | $47.13 | $1.8206 (4.046%, 158.9%/yr) | 4.735% | 185.9% | $47.62 (5.817%) | in range -235680..-233660, 4 ranges, HYPE 67.70 |
| Project X 0.05% ±20%, own rule | $47.86 | $0.9192 (2.043%, 80.2%/yr) | 6.349% | 249.3% | $47.62 (5.817%) | in range -237510..-233440, 1 range, HYPE 67.70 |
| Project X 0.3% ±10%, own rule | $47.51 | $2.1530 (4.784%, 187.9%/yr) | 5.581% | 219.2% | $47.70 (5.997%) | in range -235620..-233580, 4 ranges, HYPE 67.78 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.82 | $0.7475 (1.661%, 65.2%/yr) | -0.403% | -15.8% | $45.00 (0.000%) | LP fees $0.7660 + funding $0.0338 − hedge fees $0.0523 (73 trades); short 0.1830 vs LP 0.1587 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.92 | $1.6967 (3.770%, 148.1%/yr) | -0.168% | -6.6% | $45.00 (0.000%) | LP fees $1.7781 + funding $0.0394 − hedge fees $0.1208 (112 trades); short 0.2406 vs LP 0.1829 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0009 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0464 (0.103%, 4.0%/yr) | 0.103% | 4.0% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0475 (0.106%, 4.1%/yr) | 0.106% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.33% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0473 (0.105%, 4.1%/yr) | 0.105% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.81% realised 24h, HyperLend 4.33% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
