# Paper book, junior strategies

Marked 2026-12-03T21:03:56Z, 12.18 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.87 | $1.8939 (4.193%, 125.7%/yr) | -2.869% | -86.0% | $46.37 (2.678%) | in range -236260..-234240, 8 ranges, HYPE 63.65 |
| Nest ±20%, own rule | $43.52 | $1.1004 (2.445%, 73.3%/yr) | -3.285% | -98.5% | $46.20 (2.676%) | in range -237970..-233900, 3 ranges, HYPE 63.65 |
| Project X 0.05% ±10%, own rule | $43.95 | $2.7941 (6.209%, 186.1%/yr) | -2.343% | -70.2% | $46.35 (2.995%) | in range -235650..-233630, 8 ranges, HYPE 64.28 |
| Project X 0.05% ±20%, own rule | $43.95 | $1.4495 (3.221%, 96.6%/yr) | -2.336% | -70.0% | $46.35 (2.995%) | in range -237910..-233850, 3 ranges, HYPE 64.28 |
| Project X 0.3% ±10%, own rule | $43.72 | $3.4591 (7.687%, 230.4%/yr) | -2.843% | -85.2% | $46.46 (3.240%) | in range -235620..-233520, 8 ranges, HYPE 64.44 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.52 | $1.1696 (2.599%, 77.9%/yr) | -1.075% | -32.2% | $45.00 (0.000%) | LP fees $1.2033 + funding $0.0481 − hedge fees $0.0819 (100 trades); short 0.1718 vs LP 0.1761 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.27 | $2.7289 (6.064%, 181.8%/yr) | -1.628% | -48.8% | $45.00 (0.000%) | LP fees $2.8636 + funding $0.0539 − hedge fees $0.1887 (154 trades); short 0.3219 vs LP 0.3202 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0122 (0.027%, 0.8%/yr) | 0.027% | 0.8% | $45.00 (0.000%) | Hypercore reports 11.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0797 (0.177%, 5.3%/yr) | 0.177% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0650 (0.144%, 4.3%/yr) | 0.144% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.94% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0784 (0.174%, 5.2%/yr) | 0.174% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 8.77% realised 24h, HyperLend 3.94% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
