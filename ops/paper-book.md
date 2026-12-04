# Paper book, junior strategies

Marked 2026-12-04T14:25:01Z, 12.90 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.93 | $1.9016 (4.210%, 119.1%/yr) | -2.742% | -77.6% | $46.24 (2.390%) | in range -236260..-234240, 8 ranges, HYPE 63.30 |
| Nest ±20%, own rule | $43.51 | $1.1600 (2.578%, 72.9%/yr) | -3.314% | -93.8% | $46.07 (2.387%) | in range -237970..-233900, 3 ranges, HYPE 63.30 |
| Project X 0.05% ±10%, own rule | $43.94 | $3.1172 (6.927%, 196.0%/yr) | -2.347% | -66.4% | $46.04 (2.314%) | in range -235650..-233630, 8 ranges, HYPE 63.46 |
| Project X 0.05% ±20%, own rule | $43.94 | $1.6074 (3.572%, 101.1%/yr) | -2.367% | -67.0% | $46.04 (2.314%) | in range -237910..-233850, 3 ranges, HYPE 63.46 |
| Project X 0.3% ±10%, own rule | $43.69 | $3.8957 (8.657%, 245.0%/yr) | -2.909% | -82.3% | $46.03 (2.294%) | in range -235620..-233520, 8 ranges, HYPE 63.30 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.3064 (2.903%, 82.1%/yr) | -1.105% | -31.3% | $45.00 (0.000%) | LP fees $1.3431 + funding $0.0521 − hedge fees $0.0888 (111 trades); short 0.1885 vs LP 0.1959 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.30 | $3.0896 (6.866%, 194.3%/yr) | -1.546% | -43.8% | $45.00 (0.000%) | LP fees $3.2311 + funding $0.0612 − hedge fees $0.2028 (166 trades); short 0.3574 vs LP 0.3713 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0162 (0.036%, 1.0%/yr) | 0.036% | 1.0% | $45.00 (0.000%) | Hypercore reports 12.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0850 (0.189%, 5.3%/yr) | 0.189% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0687 (0.153%, 4.3%/yr) | 0.153% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0837 (0.186%, 5.3%/yr) | 0.186% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.58% realised 24h, HyperLend 3.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
