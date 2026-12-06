# Paper book, junior strategies

Marked 2026-12-06T17:28:22Z, 15.03 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.06 | $2.0695 (4.582%, 111.3%/yr) | -6.872% | -166.9% | $45.62 (1.005%) | in range -235970..-233960, 11 ranges, HYPE 61.62 |
| Nest ±20%, own rule | $43.35 | $1.3907 (3.090%, 75.1%/yr) | -3.677% | -89.3% | $45.45 (1.001%) | in range -237970..-233900, 3 ranges, HYPE 61.62 |
| Project X 0.05% ±10%, own rule | $42.43 | $4.3419 (9.649%, 234.4%/yr) | -5.707% | -138.6% | $45.42 (0.933%) | in range -236620..-234600, 11 ranges, HYPE 61.78 |
| Project X 0.05% ±20%, own rule | $44.16 | $2.2378 (4.973%, 120.8%/yr) | -1.859% | -45.2% | $45.42 (0.933%) | in range -237910..-233850, 3 ranges, HYPE 61.78 |
| Project X 0.3% ±10%, own rule | $44.08 | $5.6735 (12.608%, 306.3%/yr) | -2.034% | -49.4% | $45.41 (0.913%) | in range -236520..-234480, 9 ranges, HYPE 61.63 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.8599 (4.133%, 100.4%/yr) | -1.099% | -26.7% | $45.00 (0.000%) | LP fees $1.9016 + funding $0.0672 − hedge fees $0.1089 (136 trades); short 0.2417 vs LP 0.2395 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.51 | $4.6112 (10.247%, 248.9%/yr) | -1.091% | -26.5% | $45.00 (0.000%) | LP fees $4.7871 + funding $0.0787 − hedge fees $0.2546 (205 trades); short 0.2097 vs LP 0.2206 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0044 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1017 (0.226%, 5.5%/yr) | 0.226% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0845 (0.188%, 4.6%/yr) | 0.188% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 3.75% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1025 (0.228%, 5.5%/yr) | 0.228% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.17% realised 24h, HyperLend 3.75% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
