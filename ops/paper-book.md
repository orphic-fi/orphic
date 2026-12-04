# Paper book, junior strategies

Marked 2026-12-04T15:08:23Z, 12.93 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.76 | $1.9020 (4.211%, 118.9%/yr) | -3.119% | -88.1% | $45.95 (1.738%) | in range -236260..-234240, 8 ranges, HYPE 62.51 |
| Nest ±20%, own rule | $43.34 | $1.1632 (2.585%, 73.0%/yr) | -3.699% | -104.4% | $45.78 (1.734%) | in range -237970..-233900, 3 ranges, HYPE 62.51 |
| Project X 0.05% ±10%, own rule | $43.62 | $3.1375 (6.972%, 196.8%/yr) | -3.058% | -86.3% | $45.75 (1.670%) | in range -235650..-233630, 8 ranges, HYPE 62.67 |
| Project X 0.05% ±20%, own rule | $43.77 | $1.6164 (3.592%, 101.4%/yr) | -2.743% | -77.4% | $45.75 (1.670%) | in range -237910..-233850, 3 ranges, HYPE 62.67 |
| Project X 0.3% ±10%, own rule | $43.41 | $3.9225 (8.717%, 246.1%/yr) | -3.535% | -99.8% | $45.78 (1.731%) | in range -235620..-233520, 8 ranges, HYPE 62.62 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.3139 (2.920%, 82.4%/yr) | -1.105% | -31.2% | $45.00 (0.000%) | LP fees $1.3511 + funding $0.0522 − hedge fees $0.0895 (112 trades); short 0.2103 vs LP 0.2140 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.32 | $3.1117 (6.915%, 195.2%/yr) | -1.511% | -42.7% | $45.00 (0.000%) | LP fees $3.2538 + funding $0.0615 − hedge fees $0.2036 (167 trades); short 0.3848 vs LP 0.4009 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0163 (0.036%, 1.0%/yr) | 0.036% | 1.0% | $45.00 (0.000%) | Hypercore reports 12.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0853 (0.189%, 5.3%/yr) | 0.189% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0688 (0.153%, 4.3%/yr) | 0.153% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0840 (0.187%, 5.3%/yr) | 0.187% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.71% realised 24h, HyperLend 3.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
