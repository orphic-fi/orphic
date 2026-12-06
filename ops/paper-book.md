# Paper book, junior strategies

Marked 2026-12-06T18:45:12Z, 15.08 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.26 | $2.0724 (4.589%, 111.1%/yr) | -6.428% | -155.6% | $45.81 (1.428%) | in range -235970..-233960, 11 ranges, HYPE 62.14 |
| Nest ±20%, own rule | $43.47 | $1.3923 (3.094%, 74.9%/yr) | -3.389% | -82.0% | $45.64 (1.424%) | in range -237970..-233900, 3 ranges, HYPE 62.14 |
| Project X 0.05% ±10%, own rule | $42.54 | $4.3531 (9.674%, 234.2%/yr) | -5.458% | -132.1% | $45.63 (1.403%) | in range -236620..-234600, 11 ranges, HYPE 62.35 |
| Project X 0.05% ±20%, own rule | $44.32 | $2.2474 (4.994%, 120.9%/yr) | -1.515% | -36.7% | $45.63 (1.403%) | in range -237910..-233850, 3 ranges, HYPE 62.35 |
| Project X 0.3% ±10%, own rule | $44.24 | $5.6973 (12.661%, 306.5%/yr) | -1.693% | -41.0% | $45.63 (1.394%) | in range -236520..-234480, 9 ranges, HYPE 62.21 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.8686 (4.152%, 100.5%/yr) | -1.100% | -26.6% | $45.00 (0.000%) | LP fees $1.9101 + funding $0.0673 − hedge fees $0.1089 (136 trades); short 0.2417 vs LP 0.2261 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.6317 (10.293%, 249.1%/yr) | -1.112% | -26.9% | $45.00 (0.000%) | LP fees $4.8080 + funding $0.0789 − hedge fees $0.2552 (206 trades); short 0.2347 vs LP 0.1932 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0047 (-0.011%, -0.3%/yr) | -0.011% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1020 (0.227%, 5.5%/yr) | 0.227% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0847 (0.188%, 4.6%/yr) | 0.188% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 3.76% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1028 (0.229%, 5.5%/yr) | 0.229% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.00% realised 24h, HyperLend 3.76% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
