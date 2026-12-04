# Paper book, junior strategies

Marked 2026-12-04T17:54:29Z, 13.04 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.62 | $1.9028 (4.213%, 117.9%/yr) | -3.411% | -95.4% | $45.74 (1.280%) | in range -236260..-234240, 8 ranges, HYPE 61.96 |
| Nest ±20%, own rule | $43.21 | $1.1695 (2.599%, 72.7%/yr) | -3.982% | -111.4% | $45.57 (1.276%) | in range -237970..-233900, 3 ranges, HYPE 61.96 |
| Project X 0.05% ±10%, own rule | $43.39 | $3.1817 (7.070%, 197.8%/yr) | -3.582% | -100.2% | $45.53 (1.181%) | in range -235650..-233630, 8 ranges, HYPE 62.08 |
| Project X 0.05% ±20%, own rule | $43.64 | $1.6375 (3.639%, 101.8%/yr) | -3.021% | -84.5% | $45.53 (1.181%) | in range -237910..-233850, 3 ranges, HYPE 62.08 |
| Project X 0.3% ±10%, own rule | $43.21 | $3.9673 (8.816%, 246.7%/yr) | -3.968% | -111.0% | $45.59 (1.322%) | in range -235620..-233520, 8 ranges, HYPE 62.12 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.52 | $1.3325 (2.961%, 82.9%/yr) | -1.069% | -29.9% | $45.00 (0.000%) | LP fees $1.3698 + funding $0.0526 − hedge fees $0.0898 (113 trades); short 0.2236 vs LP 0.2280 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.35 | $3.1493 (6.999%, 195.8%/yr) | -1.436% | -40.2% | $45.00 (0.000%) | LP fees $3.2915 + funding $0.0621 − hedge fees $0.2043 (168 trades); short 0.4094 vs LP 0.4229 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0157 (0.035%, 1.0%/yr) | 0.035% | 1.0% | $45.00 (0.000%) | Hypercore reports 12.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0861 (0.191%, 5.4%/yr) | 0.191% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0694 (0.154%, 4.3%/yr) | 0.154% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.86% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0848 (0.188%, 5.3%/yr) | 0.188% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.81% realised 24h, HyperLend 3.86% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
