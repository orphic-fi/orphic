# Paper book, junior strategies

Marked 2026-12-06T15:26:07Z, 14.94 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.14 | $2.0657 (4.574%, 111.7%/yr) | -6.704% | -163.8% | $45.69 (1.174%) | in range -235970..-233960, 11 ranges, HYPE 61.83 |
| Nest ±20%, own rule | $43.39 | $1.3885 (3.086%, 75.4%/yr) | -3.567% | -87.1% | $45.53 (1.170%) | in range -237970..-233900, 3 ranges, HYPE 61.83 |
| Project X 0.05% ±10%, own rule | $42.45 | $4.3214 (9.603%, 234.6%/yr) | -5.670% | -138.5% | $45.49 (1.097%) | in range -236620..-234600, 11 ranges, HYPE 61.98 |
| Project X 0.05% ±20%, own rule | $44.21 | $2.2290 (4.953%, 121.0%/yr) | -1.764% | -43.1% | $45.49 (1.097%) | in range -237910..-233850, 3 ranges, HYPE 61.98 |
| Project X 0.3% ±10%, own rule | $44.13 | $5.6535 (12.563%, 306.9%/yr) | -1.941% | -47.4% | $45.51 (1.134%) | in range -236520..-234480, 9 ranges, HYPE 61.89 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8522 (4.116%, 100.5%/yr) | -1.111% | -27.1% | $45.00 (0.000%) | LP fees $1.8938 + funding $0.0668 − hedge fees $0.1084 (135 trades); short 0.2251 vs LP 0.2347 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.5947 (10.210%, 249.4%/yr) | -1.106% | -27.0% | $45.00 (0.000%) | LP fees $4.7694 + funding $0.0784 − hedge fees $0.2532 (203 trades); short 0.1873 vs LP 0.2077 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0053 (-0.012%, -0.3%/yr) | -0.012% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1012 (0.225%, 5.5%/yr) | 0.225% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0840 (0.187%, 4.6%/yr) | 0.187% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 5.75% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1020 (0.227%, 5.5%/yr) | 0.227% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.37% realised 24h, HyperLend 5.75% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
