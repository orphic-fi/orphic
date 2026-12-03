# Paper book, junior strategies

Marked 2026-12-03T15:19:06Z, 11.94 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.88 | $1.8899 (4.184%, 128.0%/yr) | -2.851% | -87.2% | $46.53 (3.028%) | in range -236260..-234240, 8 ranges, HYPE 64.07 |
| Nest ±20%, own rule | $43.58 | $1.0696 (2.377%, 72.7%/yr) | -3.166% | -96.8% | $46.36 (3.026%) | in range -237970..-233900, 3 ranges, HYPE 64.07 |
| Project X 0.05% ±10%, own rule | $44.07 | $2.6947 (5.988%, 183.1%/yr) | -2.058% | -62.9% | $46.58 (3.521%) | OUT -236630..-234620, 7 ranges, HYPE 64.92 |
| Project X 0.05% ±20%, own rule | $43.98 | $1.3628 (3.028%, 92.6%/yr) | -2.261% | -69.1% | $46.58 (3.521%) | in range -237910..-233850, 3 ranges, HYPE 64.92 |
| Project X 0.3% ±10%, own rule | $43.82 | $3.2614 (7.248%, 221.6%/yr) | -2.628% | -80.4% | $46.58 (3.520%) | OUT -236820..-234780, 7 ranges, HYPE 64.78 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.57 | $1.0976 (2.439%, 74.6%/yr) | -0.951% | -29.1% | $45.00 (0.000%) | LP fees $1.1265 + funding $0.0485 − hedge fees $0.0774 (96 trades); short 0.1966 vs LP 0.1613 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.29 | $2.5752 (5.723%, 175.0%/yr) | -1.571% | -48.0% | $45.00 (0.000%) | LP fees $2.6971 + funding $0.0544 − hedge fees $0.1764 (150 trades); short 0.0471 vs LP 0.0370 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0088 (0.019%, 0.6%/yr) | 0.019% | 0.6% | $45.00 (0.000%) | Hypercore reports 11.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0783 (0.174%, 5.3%/yr) | 0.174% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0639 (0.142%, 4.3%/yr) | 0.142% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0770 (0.171%, 5.2%/yr) | 0.171% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.12% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
