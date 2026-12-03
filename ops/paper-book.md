# Paper book, junior strategies

Marked 2026-12-03T14:20:27Z, 11.90 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.30 | $1.8882 (4.181%, 128.3%/yr) | -4.126% | -126.6% | $45.63 (1.031%) | in range -236260..-234240, 8 ranges, HYPE 61.66 |
| Nest ±20%, own rule | $43.02 | $1.0564 (2.348%, 72.0%/yr) | -4.402% | -135.1% | $45.46 (1.026%) | in range -237970..-233900, 3 ranges, HYPE 61.66 |
| Project X 0.05% ±10%, own rule | $43.72 | $2.6094 (5.799%, 177.9%/yr) | -2.847% | -87.4% | $45.56 (1.247%) | in range -236630..-234620, 7 ranges, HYPE 62.16 |
| Project X 0.05% ±20%, own rule | $43.34 | $1.3216 (2.937%, 90.1%/yr) | -3.678% | -112.9% | $45.56 (1.247%) | in range -237910..-233850, 3 ranges, HYPE 62.16 |
| Project X 0.3% ±10%, own rule | $43.56 | $3.1794 (7.065%, 216.8%/yr) | -3.211% | -98.5% | $45.56 (1.253%) | in range -236820..-234780, 7 ranges, HYPE 62.04 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.63 | $1.0646 (2.366%, 72.6%/yr) | -0.818% | -25.1% | $45.00 (0.000%) | LP fees $1.0900 + funding $0.0501 − hedge fees $0.0755 (95 trades); short 0.2633 vs LP 0.2239 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.40 | $2.5080 (5.573%, 171.0%/yr) | -1.336% | -41.0% | $45.00 (0.000%) | LP fees $2.6248 + funding $0.0556 − hedge fees $0.1724 (149 trades); short 0.1873 vs LP 0.1143 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0076 (0.017%, 0.5%/yr) | 0.017% | 0.5% | $45.00 (0.000%) | Hypercore reports 11.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0780 (0.173%, 5.3%/yr) | 0.173% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0637 (0.142%, 4.3%/yr) | 0.142% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.84% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0768 (0.171%, 5.2%/yr) | 0.171% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.39% realised 24h, HyperLend 3.84% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
