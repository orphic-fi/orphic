# Paper book, junior strategies

Marked 2026-12-01T00:40:31Z, 9.33 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.65 | $1.3945 (3.088%, 120.8%/yr) | 3.281% | 128.4% | $47.76 (5.757%) | in range -235650..-233640, 4 ranges, HYPE 67.37 |
| Nest ±20%, own rule | $47.67 | $0.7461 (1.658%, 64.9%/yr) | 5.936% | 232.3% | $47.59 (5.759%) | in range -237550..-233480, 1 range, HYPE 67.37 |
| Project X 0.05% ±10%, own rule | $47.05 | $1.8246 (4.055%, 158.7%/yr) | 4.549% | 178.0% | $47.46 (5.474%) | in range -235680..-233660, 4 ranges, HYPE 67.29 |
| Project X 0.05% ±20%, own rule | $47.78 | $0.9194 (2.043%, 80.0%/yr) | 6.175% | 241.7% | $47.46 (5.474%) | in range -237510..-233440, 1 range, HYPE 67.29 |
| Project X 0.3% ±10%, own rule | $47.43 | $2.1590 (4.798%, 187.8%/yr) | 5.404% | 211.5% | $47.56 (5.684%) | in range -235620..-233580, 4 ranges, HYPE 67.40 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.81 | $0.7470 (1.660%, 65.0%/yr) | -0.424% | -16.6% | $45.00 (0.000%) | LP fees $0.7661 + funding $0.0341 − hedge fees $0.0532 (74 trades); short 0.1537 vs LP 0.1672 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.93 | $1.7002 (3.778%, 147.9%/yr) | -0.163% | -6.4% | $45.00 (0.000%) | LP fees $1.7831 + funding $0.0397 − hedge fees $0.1226 (113 trades); short 0.1828 vs LP 0.1983 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0005 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0466 (0.103%, 4.0%/yr) | 0.103% | 4.0% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0477 (0.106%, 4.1%/yr) | 0.106% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.34% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0475 (0.105%, 4.1%/yr) | 0.105% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.81% realised 24h, HyperLend 4.34% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
