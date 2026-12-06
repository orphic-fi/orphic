# Paper book, junior strategies

Marked 2026-12-06T16:12:15Z, 14.97 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.14 | $2.0671 (4.577%, 111.6%/yr) | -6.694% | -163.2% | $45.70 (1.180%) | in range -235970..-233960, 11 ranges, HYPE 61.84 |
| Nest ±20%, own rule | $43.40 | $1.3893 (3.087%, 75.3%/yr) | -3.561% | -86.8% | $45.53 (1.176%) | in range -237970..-233900, 3 ranges, HYPE 61.84 |
| Project X 0.05% ±10%, own rule | $42.46 | $4.3295 (9.621%, 234.5%/yr) | -5.646% | -137.6% | $45.50 (1.110%) | in range -236620..-234600, 11 ranges, HYPE 61.99 |
| Project X 0.05% ±20%, own rule | $44.21 | $2.2331 (4.962%, 121.0%/yr) | -1.746% | -42.6% | $45.50 (1.110%) | in range -237910..-233850, 3 ranges, HYPE 61.99 |
| Project X 0.3% ±10%, own rule | $44.12 | $5.6621 (12.582%, 306.7%/yr) | -1.949% | -47.5% | $45.49 (1.090%) | in range -236520..-234480, 9 ranges, HYPE 61.84 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8556 (4.123%, 100.5%/yr) | -1.114% | -27.2% | $45.00 (0.000%) | LP fees $1.8975 + funding $0.0670 − hedge fees $0.1089 (136 trades); short 0.2417 vs LP 0.2344 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.6014 (10.225%, 249.3%/yr) | -1.115% | -27.2% | $45.00 (0.000%) | LP fees $4.7770 + funding $0.0786 − hedge fees $0.2542 (204 trades); short 0.2233 vs LP 0.2103 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0046 (-0.010%, -0.3%/yr) | -0.010% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1013 (0.225%, 5.5%/yr) | 0.225% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0842 (0.187%, 4.6%/yr) | 0.187% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 5.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1022 (0.227%, 5.5%/yr) | 0.227% | 5.5% | $45.00 (0.000%) | in hyperlend, 5 moves; Felix 5.27% realised 24h, HyperLend 5.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
