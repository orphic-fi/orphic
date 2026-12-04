# Paper book, junior strategies

Marked 2026-12-04T19:08:31Z, 13.10 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.88 | $1.9034 (4.214%, 117.5%/yr) | -2.846% | -79.3% | $46.11 (2.090%) | in range -236260..-234240, 8 ranges, HYPE 62.94 |
| Nest ±20%, own rule | $43.44 | $1.1746 (2.610%, 72.7%/yr) | -3.458% | -96.4% | $45.94 (2.087%) | in range -237970..-233900, 3 ranges, HYPE 62.94 |
| Project X 0.05% ±10%, own rule | $43.94 | $3.2232 (7.163%, 199.6%/yr) | -2.363% | -65.9% | $45.94 (2.093%) | in range -235650..-233630, 8 ranges, HYPE 63.19 |
| Project X 0.05% ±20%, own rule | $43.93 | $1.6592 (3.687%, 102.8%/yr) | -2.384% | -66.4% | $45.94 (2.093%) | in range -237910..-233850, 3 ranges, HYPE 63.19 |
| Project X 0.3% ±10%, own rule | $43.68 | $4.0063 (8.903%, 248.1%/yr) | -2.924% | -81.5% | $45.93 (2.075%) | in range -235620..-233520, 8 ranges, HYPE 63.03 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.3521 (3.005%, 83.7%/yr) | -1.053% | -29.3% | $45.00 (0.000%) | LP fees $1.3890 + funding $0.0529 − hedge fees $0.0898 (113 trades); short 0.2236 vs LP 0.2024 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.36 | $3.1814 (7.070%, 197.1%/yr) | -1.420% | -39.6% | $45.00 (0.000%) | LP fees $3.3243 + funding $0.0628 − hedge fees $0.2056 (170 trades); short 0.4110 vs LP 0.3835 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0171 (0.038%, 1.1%/yr) | 0.038% | 1.1% | $45.00 (0.000%) | Hypercore reports 12.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0864 (0.192%, 5.3%/yr) | 0.192% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0696 (0.155%, 4.3%/yr) | 0.155% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.86% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0851 (0.189%, 5.3%/yr) | 0.189% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.81% realised 24h, HyperLend 3.86% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
