# Paper book, junior strategies

Marked 2026-12-04T01:54:20Z, 12.38 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.04 | $1.8960 (4.198%, 123.8%/yr) | -2.481% | -73.2% | $46.70 (3.400%) | in range -236260..-234240, 8 ranges, HYPE 64.52 |
| Nest ±20%, own rule | $43.71 | $1.1170 (2.482%, 73.2%/yr) | -2.873% | -84.7% | $46.53 (3.399%) | in range -237970..-233900, 3 ranges, HYPE 64.52 |
| Project X 0.05% ±10%, own rule | $44.33 | $2.8831 (6.407%, 188.9%/yr) | -1.482% | -43.7% | $46.66 (3.697%) | in range -235650..-233630, 8 ranges, HYPE 65.13 |
| Project X 0.05% ±20%, own rule | $44.15 | $1.4943 (3.321%, 97.9%/yr) | -1.884% | -55.6% | $46.66 (3.697%) | in range -237910..-233850, 3 ranges, HYPE 65.13 |
| Project X 0.3% ±10%, own rule | $44.09 | $3.5895 (7.977%, 235.2%/yr) | -2.024% | -59.7% | $46.70 (3.783%) | in range -235620..-233520, 8 ranges, HYPE 65.10 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.2084 (2.685%, 79.2%/yr) | -1.027% | -30.3% | $45.00 (0.000%) | LP fees $1.2429 + funding $0.0486 − hedge fees $0.0832 (103 trades); short 0.1559 vs LP 0.1575 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.35 | $2.8376 (6.306%, 186.0%/yr) | -1.439% | -42.4% | $45.00 (0.000%) | LP fees $2.9734 + funding $0.0549 − hedge fees $0.1907 (157 trades); short 0.2837 vs LP 0.2939 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0144 (0.032%, 0.9%/yr) | 0.032% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0810 (0.180%, 5.3%/yr) | 0.180% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0662 (0.147%, 4.3%/yr) | 0.147% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.38% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0798 (0.177%, 5.2%/yr) | 0.177% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 7.48% realised 24h, HyperLend 4.38% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
