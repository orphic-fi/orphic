# Paper book, junior strategies

Marked 2026-12-06T13:39:18Z, 14.87 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.11 | $2.0604 (4.562%, 112.0%/yr) | -6.762% | -166.0% | $45.68 (1.132%) | in range -235970..-233960, 11 ranges, HYPE 61.78 |
| Nest ±20%, own rule | $43.38 | $1.3854 (3.079%, 75.6%/yr) | -3.602% | -88.4% | $45.51 (1.127%) | in range -237970..-233900, 3 ranges, HYPE 61.78 |
| Project X 0.05% ±10%, own rule | $42.40 | $4.2988 (9.553%, 234.5%/yr) | -5.771% | -141.7% | $45.45 (0.996%) | in range -236620..-234600, 11 ranges, HYPE 61.86 |
| Project X 0.05% ±20%, own rule | $44.16 | $2.2168 (4.926%, 120.9%/yr) | -1.862% | -45.7% | $45.45 (0.996%) | in range -237910..-233850, 3 ranges, HYPE 61.86 |
| Project X 0.3% ±10%, own rule | $44.11 | $5.6332 (12.518%, 307.3%/yr) | -1.975% | -48.5% | $45.52 (1.153%) | in range -236520..-234480, 9 ranges, HYPE 61.92 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.8410 (4.091%, 100.4%/yr) | -1.136% | -27.9% | $45.00 (0.000%) | LP fees $1.8830 + funding $0.0665 − hedge fees $0.1084 (135 trades); short 0.2251 vs LP 0.2376 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.49 | $4.5776 (10.172%, 249.7%/yr) | -1.138% | -27.9% | $45.00 (0.000%) | LP fees $4.7516 + funding $0.0781 − hedge fees $0.2521 (201 trades); short 0.1775 vs LP 0.2065 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0043 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1007 (0.224%, 5.5%/yr) | 0.224% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0835 (0.185%, 4.6%/yr) | 0.185% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 5.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1015 (0.226%, 5.5%/yr) | 0.226% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.57% realised 24h, HyperLend 5.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
