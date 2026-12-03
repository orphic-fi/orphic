# Paper book, junior strategies

Marked 2026-12-03T14:35:54Z, 11.91 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.51 | $1.8885 (4.182%, 128.2%/yr) | -3.661% | -112.2% | $45.91 (1.650%) | in range -236260..-234240, 8 ranges, HYPE 62.40 |
| Nest ±20%, own rule | $43.21 | $1.0593 (2.354%, 72.2%/yr) | -3.986% | -122.2% | $45.74 (1.646%) | in range -237970..-233900, 3 ranges, HYPE 62.40 |
| Project X 0.05% ±10%, own rule | $43.85 | $2.6262 (5.836%, 178.9%/yr) | -2.549% | -78.1% | $45.85 (1.891%) | in range -236630..-234620, 7 ranges, HYPE 62.94 |
| Project X 0.05% ±20%, own rule | $43.54 | $1.3297 (2.955%, 90.6%/yr) | -3.240% | -99.3% | $45.85 (1.891%) | in range -237910..-233850, 3 ranges, HYPE 62.94 |
| Project X 0.3% ±10%, own rule | $43.68 | $3.2065 (7.126%, 218.4%/yr) | -2.933% | -89.9% | $45.92 (2.052%) | in range -236820..-234780, 7 ranges, HYPE 63.00 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.60 | $1.0718 (2.382%, 73.0%/yr) | -0.887% | -27.2% | $45.00 (0.000%) | LP fees $1.0971 + funding $0.0501 − hedge fees $0.0755 (95 trades); short 0.2633 vs LP 0.2057 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.33 | $2.5319 (5.626%, 172.5%/yr) | -1.494% | -45.8% | $45.00 (0.000%) | LP fees $2.6487 + funding $0.0556 − hedge fees $0.1724 (149 trades); short 0.1873 vs LP 0.0689 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0074 (0.016%, 0.5%/yr) | 0.016% | 0.5% | $45.00 (0.000%) | Hypercore reports 11.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0781 (0.174%, 5.3%/yr) | 0.174% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0637 (0.142%, 4.3%/yr) | 0.142% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.88% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0769 (0.171%, 5.2%/yr) | 0.171% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.32% realised 24h, HyperLend 3.88% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
