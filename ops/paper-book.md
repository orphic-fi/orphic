# Paper book, junior strategies

Marked 2026-12-01T02:20:34Z, 9.40 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.88 | $1.4217 (3.148%, 122.3%/yr) | 3.789% | 147.2% | $48.10 (6.511%) | in range -235650..-233640, 4 ranges, HYPE 68.29 |
| Nest ±20%, own rule | $47.85 | $0.7606 (1.690%, 65.7%/yr) | 6.323% | 245.6% | $47.93 (6.515%) | in range -237550..-233480, 1 range, HYPE 68.29 |
| Project X 0.05% ±10%, own rule | $47.28 | $1.8476 (4.106%, 159.5%/yr) | 5.058% | 196.5% | $47.86 (6.346%) | in range -235680..-233660, 4 ranges, HYPE 68.35 |
| Project X 0.05% ±20%, own rule | $47.99 | $0.9354 (2.079%, 80.8%/yr) | 6.635% | 257.8% | $47.86 (6.346%) | in range -237510..-233440, 1 range, HYPE 68.35 |
| Project X 0.3% ±10%, own rule | $47.64 | $2.1870 (4.860%, 188.8%/yr) | 5.867% | 227.9% | $47.87 (6.376%) | in range -235620..-233580, 4 ranges, HYPE 68.24 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.79 | $0.7600 (1.689%, 65.6%/yr) | -0.457% | -17.8% | $45.00 (0.000%) | LP fees $0.7795 + funding $0.0343 − hedge fees $0.0538 (76 trades); short 0.1748 vs LP 0.1458 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.91 | $1.7224 (3.828%, 148.7%/yr) | -0.203% | -7.9% | $45.00 (0.000%) | LP fees $1.8060 + funding $0.0400 − hedge fees $0.1236 (115 trades); short 0.2153 vs LP 0.1646 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0002 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0469 (0.104%, 4.0%/yr) | 0.104% | 4.0% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0480 (0.107%, 4.1%/yr) | 0.107% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.29% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0478 (0.106%, 4.1%/yr) | 0.106% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.81% realised 24h, HyperLend 4.29% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
