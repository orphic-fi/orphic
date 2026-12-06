# Paper book, junior strategies

Marked 2026-12-06T17:13:00Z, 15.02 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.07 | $2.0690 (4.581%, 111.4%/yr) | -6.855% | -166.6% | $45.63 (1.023%) | in range -235970..-233960, 11 ranges, HYPE 61.65 |
| Nest ±20%, own rule | $43.35 | $1.3904 (3.090%, 75.1%/yr) | -3.666% | -89.1% | $45.46 (1.018%) | in range -237970..-233900, 3 ranges, HYPE 61.65 |
| Project X 0.05% ±10%, own rule | $42.42 | $4.3392 (9.643%, 234.4%/yr) | -5.741% | -139.6% | $45.40 (0.880%) | in range -236620..-234600, 11 ranges, HYPE 61.72 |
| Project X 0.05% ±20%, own rule | $44.14 | $2.2360 (4.969%, 120.8%/yr) | -1.901% | -46.2% | $45.40 (0.880%) | in range -237910..-233850, 3 ranges, HYPE 61.72 |
| Project X 0.3% ±10%, own rule | $44.14 | $5.6719 (12.604%, 306.4%/yr) | -1.920% | -46.7% | $45.50 (1.102%) | in range -236520..-234480, 9 ranges, HYPE 61.85 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8583 (4.130%, 100.4%/yr) | -1.101% | -26.8% | $45.00 (0.000%) | LP fees $1.9000 + funding $0.0672 − hedge fees $0.1089 (136 trades); short 0.2417 vs LP 0.2411 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.51 | $4.6098 (10.244%, 249.0%/yr) | -1.097% | -26.7% | $45.00 (0.000%) | LP fees $4.7856 + funding $0.0787 − hedge fees $0.2546 (205 trades); short 0.2097 vs LP 0.2097 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0045 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1016 (0.226%, 5.5%/yr) | 0.226% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0844 (0.188%, 4.6%/yr) | 0.188% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 3.75% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1025 (0.228%, 5.5%/yr) | 0.228% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.20% realised 24h, HyperLend 3.75% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
