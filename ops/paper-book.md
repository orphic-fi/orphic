# Paper book, junior strategies

Marked 2026-12-03T15:34:29Z, 11.95 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.98 | $1.8903 (4.185%, 127.9%/yr) | -2.625% | -80.2% | $46.78 (3.573%) | in range -236260..-234240, 8 ranges, HYPE 64.73 |
| Nest ±20%, own rule | $43.70 | $1.0728 (2.384%, 72.8%/yr) | -2.888% | -88.2% | $46.61 (3.572%) | in range -237970..-233900, 3 ranges, HYPE 64.73 |
| Project X 0.05% ±10%, own rule | $44.09 | $2.6969 (5.993%, 183.1%/yr) | -2.012% | -61.5% | $46.78 (3.955%) | OUT -236630..-234620, 7 ranges, HYPE 65.45 |
| Project X 0.05% ±20%, own rule | $44.08 | $1.3717 (3.048%, 93.1%/yr) | -2.037% | -62.2% | $46.78 (3.955%) | in range -237910..-233850, 3 ranges, HYPE 65.45 |
| Project X 0.3% ±10%, own rule | $43.84 | $3.2629 (7.251%, 221.5%/yr) | -2.579% | -78.8% | $46.78 (3.954%) | OUT -236820..-234780, 7 ranges, HYPE 65.31 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.56 | $1.1055 (2.457%, 75.1%/yr) | -0.982% | -30.0% | $45.00 (0.000%) | LP fees $1.1344 + funding $0.0485 − hedge fees $0.0774 (96 trades); short 0.1966 vs LP 0.1498 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.29 | $2.5765 (5.726%, 174.9%/yr) | -1.582% | -48.3% | $45.00 (0.000%) | LP fees $2.6985 + funding $0.0544 − hedge fees $0.1764 (150 trades); short 0.0471 vs LP 0.0370 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0090 (0.020%, 0.6%/yr) | 0.020% | 0.6% | $45.00 (0.000%) | Hypercore reports 11.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0783 (0.174%, 5.3%/yr) | 0.174% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0639 (0.142%, 4.3%/yr) | 0.142% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0771 (0.171%, 5.2%/yr) | 0.171% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.09% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
