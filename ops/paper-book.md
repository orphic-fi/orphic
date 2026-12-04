# Paper book, junior strategies

Marked 2026-12-04T10:24:48Z, 12.73 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.74 | $1.8998 (4.206%, 120.6%/yr) | -3.156% | -90.5% | $45.98 (1.804%) | in range -236260..-234240, 8 ranges, HYPE 62.59 |
| Nest ±20%, own rule | $43.34 | $1.1461 (2.547%, 73.0%/yr) | -3.696% | -105.9% | $45.81 (1.801%) | in range -237970..-233900, 3 ranges, HYPE 62.59 |
| Project X 0.05% ±10%, own rule | $43.76 | $3.0424 (6.761%, 193.8%/yr) | -2.763% | -79.2% | $45.94 (2.095%) | in range -235650..-233630, 8 ranges, HYPE 63.19 |
| Project X 0.05% ±20%, own rule | $43.84 | $1.5703 (3.490%, 100.0%/yr) | -2.580% | -74.0% | $45.94 (2.095%) | in range -237910..-233850, 3 ranges, HYPE 63.19 |
| Project X 0.3% ±10%, own rule | $43.49 | $3.8119 (8.471%, 242.8%/yr) | -3.362% | -96.4% | $45.93 (2.070%) | in range -235620..-233520, 8 ranges, HYPE 63.03 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.47 | $1.2740 (2.831%, 81.2%/yr) | -1.170% | -33.6% | $45.00 (0.000%) | LP fees $1.3103 + funding $0.0512 − hedge fees $0.0875 (109 trades); short 0.2345 vs LP 0.2017 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.24 | $3.0198 (6.711%, 192.4%/yr) | -1.691% | -48.5% | $45.00 (0.000%) | LP fees $3.1606 + funding $0.0596 − hedge fees $0.2004 (164 trades); short 0.4406 vs LP 0.3824 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0164 (0.036%, 1.0%/yr) | 0.036% | 1.0% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0839 (0.187%, 5.3%/yr) | 0.187% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0679 (0.151%, 4.3%/yr) | 0.151% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.84% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0827 (0.184%, 5.3%/yr) | 0.184% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.81% realised 24h, HyperLend 3.84% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
