# Paper book, junior strategies

Marked 2026-12-01T11:00:21Z, 9.76 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.24 | $1.5132 (3.350%, 125.3%/yr) | 4.591% | 171.8% | $48.73 (7.888%) | in range -235650..-233640, 4 ranges, HYPE 69.95 |
| Nest ±20%, own rule | $48.13 | $0.8093 (1.798%, 67.3%/yr) | 6.964% | 260.5% | $48.55 (7.894%) | in range -237550..-233480, 1 range, HYPE 69.95 |
| Project X 0.05% ±10%, own rule | $47.55 | $1.9165 (4.259%, 159.3%/yr) | 5.660% | 211.7% | $48.42 (7.605%) | in range -234910..-232900, 5 ranges, HYPE 69.87 |
| Project X 0.05% ±20%, own rule | $48.26 | $0.9763 (2.169%, 81.2%/yr) | 7.233% | 270.6% | $48.42 (7.605%) | in range -237510..-233440, 1 range, HYPE 69.87 |
| Project X 0.3% ±10%, own rule | $47.96 | $2.2652 (5.034%, 188.3%/yr) | 6.578% | 246.1% | $48.44 (7.649%) | in range -235620..-233580, 4 ranges, HYPE 69.78 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7924 (1.761%, 65.9%/yr) | -0.485% | -18.2% | $45.00 (0.000%) | LP fees $0.8135 + funding $0.0354 − hedge fees $0.0565 (81 trades); short 0.1157 vs LP 0.1157 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.90 | $1.7829 (3.962%, 148.2%/yr) | -0.225% | -8.4% | $45.00 (0.000%) | LP fees $1.8700 + funding $0.0411 − hedge fees $0.1282 (121 trades); short 0.1044 vs LP 0.1044 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0004 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0498 (0.111%, 4.1%/yr) | 0.111% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0500 (0.111%, 4.2%/yr) | 0.111% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0498 (0.111%, 4.1%/yr) | 0.111% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.83% realised 24h, HyperLend 5.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
