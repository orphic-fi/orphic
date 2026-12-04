# Paper book, junior strategies

Marked 2026-12-04T14:53:02Z, 12.92 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.76 | $1.9018 (4.211%, 119.0%/yr) | -3.107% | -87.8% | $45.96 (1.765%) | in range -236260..-234240, 8 ranges, HYPE 62.54 |
| Nest ±20%, own rule | $43.34 | $1.1621 (2.582%, 73.0%/yr) | -3.684% | -104.1% | $45.79 (1.762%) | in range -237970..-233900, 3 ranges, HYPE 62.54 |
| Project X 0.05% ±10%, own rule | $43.60 | $3.1292 (6.954%, 196.5%/yr) | -3.120% | -88.2% | $45.74 (1.635%) | in range -235650..-233630, 8 ranges, HYPE 62.63 |
| Project X 0.05% ±20%, own rule | $43.75 | $1.6123 (3.583%, 101.2%/yr) | -2.775% | -78.4% | $45.74 (1.635%) | in range -237910..-233850, 3 ranges, HYPE 62.63 |
| Project X 0.3% ±10%, own rule | $43.41 | $3.9140 (8.698%, 245.8%/yr) | -3.541% | -100.0% | $45.78 (1.742%) | in range -235620..-233520, 8 ranges, HYPE 62.63 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.3107 (2.913%, 82.3%/yr) | -1.122% | -31.7% | $45.00 (0.000%) | LP fees $1.3475 + funding $0.0521 − hedge fees $0.0888 (111 trades); short 0.1885 vs LP 0.2149 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.30 | $3.1050 (6.900%, 195.0%/yr) | -1.548% | -43.7% | $45.00 (0.000%) | LP fees $3.2466 + funding $0.0612 − hedge fees $0.2028 (166 trades); short 0.3574 vs LP 0.4003 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0161 (0.036%, 1.0%/yr) | 0.036% | 1.0% | $45.00 (0.000%) | Hypercore reports 12.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0851 (0.189%, 5.3%/yr) | 0.189% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0688 (0.153%, 4.3%/yr) | 0.153% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0839 (0.186%, 5.3%/yr) | 0.186% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.64% realised 24h, HyperLend 3.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
