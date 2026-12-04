# Paper book, junior strategies

Marked 2026-12-04T20:53:10Z, 13.17 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.87 | $1.9043 (4.216%, 116.9%/yr) | -2.856% | -79.2% | $46.08 (2.020%) | in range -236260..-234240, 8 ranges, HYPE 62.85 |
| Nest ±20%, own rule | $43.43 | $1.1813 (2.625%, 72.8%/yr) | -3.485% | -96.6% | $45.91 (2.017%) | in range -237970..-233900, 3 ranges, HYPE 62.85 |
| Project X 0.05% ±10%, own rule | $43.93 | $3.2699 (7.266%, 201.4%/yr) | -2.388% | -66.2% | $45.89 (1.983%) | in range -235650..-233630, 8 ranges, HYPE 63.05 |
| Project X 0.05% ±20%, own rule | $43.92 | $1.6820 (3.738%, 103.6%/yr) | -2.401% | -66.5% | $45.89 (1.983%) | in range -237910..-233850, 3 ranges, HYPE 63.05 |
| Project X 0.3% ±10%, own rule | $43.73 | $4.0761 (9.058%, 251.1%/yr) | -2.815% | -78.0% | $45.92 (2.036%) | in range -235620..-233520, 8 ranges, HYPE 62.98 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.55 | $1.3725 (3.050%, 84.5%/yr) | -1.001% | -27.7% | $45.00 (0.000%) | LP fees $1.4092 + funding $0.0531 − hedge fees $0.0898 (113 trades); short 0.2236 vs LP 0.2056 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.42 | $3.2405 (7.201%, 199.6%/yr) | -1.286% | -35.6% | $45.00 (0.000%) | LP fees $3.3830 + funding $0.0631 − hedge fees $0.2056 (170 trades); short 0.4110 vs LP 0.3859 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0187 (0.042%, 1.2%/yr) | 0.042% | 1.2% | $45.00 (0.000%) | Hypercore reports 12.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0868 (0.193%, 5.3%/yr) | 0.193% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0700 (0.156%, 4.3%/yr) | 0.156% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.88% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0856 (0.190%, 5.3%/yr) | 0.190% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.81% realised 24h, HyperLend 3.88% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
