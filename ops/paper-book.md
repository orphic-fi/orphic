# Paper book, junior strategies

Marked 2026-12-06T16:43:01Z, 14.99 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.18 | $2.0684 (4.580%, 111.5%/yr) | -6.613% | -161.0% | $45.73 (1.255%) | in range -235970..-233960, 11 ranges, HYPE 61.93 |
| Nest ±20%, own rule | $43.42 | $1.3901 (3.089%, 75.2%/yr) | -3.509% | -85.4% | $45.56 (1.251%) | in range -237970..-233900, 3 ranges, HYPE 61.93 |
| Project X 0.05% ±10%, own rule | $42.49 | $4.3367 (9.637%, 234.6%/yr) | -5.573% | -135.7% | $45.55 (1.230%) | in range -236620..-234600, 11 ranges, HYPE 62.14 |
| Project X 0.05% ±20%, own rule | $44.26 | $2.2377 (4.973%, 121.0%/yr) | -1.654% | -40.3% | $45.55 (1.230%) | in range -237910..-233850, 3 ranges, HYPE 62.14 |
| Project X 0.3% ±10%, own rule | $44.21 | $5.6728 (12.606%, 306.9%/yr) | -1.746% | -42.5% | $45.63 (1.397%) | in range -236520..-234480, 9 ranges, HYPE 62.21 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8597 (4.133%, 100.6%/yr) | -1.110% | -27.0% | $45.00 (0.000%) | LP fees $1.9015 + funding $0.0670 − hedge fees $0.1089 (136 trades); short 0.2417 vs LP 0.2310 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.6108 (10.246%, 249.4%/yr) | -1.121% | -27.3% | $45.00 (0.000%) | LP fees $4.7864 + funding $0.0786 − hedge fees $0.2542 (204 trades); short 0.2233 vs LP 0.1929 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0045 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1015 (0.225%, 5.5%/yr) | 0.225% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0843 (0.187%, 4.6%/yr) | 0.187% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 3.75% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1023 (0.227%, 5.5%/yr) | 0.227% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.23% realised 24h, HyperLend 3.75% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
