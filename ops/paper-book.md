# Paper book, junior strategies

Marked 2026-12-03T22:20:49Z, 12.23 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.09 | $1.8948 (4.195%, 125.2%/yr) | -2.370% | -70.7% | $46.91 (3.863%) | in range -236260..-234240, 8 ranges, HYPE 65.08 |
| Nest ±20%, own rule | $43.80 | $1.1080 (2.462%, 73.5%/yr) | -2.675% | -79.8% | $46.74 (3.862%) | in range -237970..-233900, 3 ranges, HYPE 65.08 |
| Project X 0.05% ±10%, own rule | $44.50 | $2.8375 (6.305%, 188.2%/yr) | -1.113% | -33.2% | $46.92 (4.257%) | in range -235650..-233630, 8 ranges, HYPE 65.81 |
| Project X 0.05% ±20%, own rule | $44.24 | $1.4727 (3.273%, 97.7%/yr) | -1.679% | -50.1% | $46.92 (4.257%) | in range -237910..-233850, 3 ranges, HYPE 65.81 |
| Project X 0.3% ±10%, own rule | $44.28 | $3.5343 (7.854%, 234.4%/yr) | -1.604% | -47.9% | $46.98 (4.396%) | in range -235620..-233520, 8 ranges, HYPE 65.84 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.52 | $1.1897 (2.644%, 78.9%/yr) | -1.058% | -31.6% | $45.00 (0.000%) | LP fees $1.2238 + funding $0.0483 − hedge fees $0.0824 (101 trades); short 0.1527 vs LP 0.1425 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.31 | $2.7915 (6.203%, 185.2%/yr) | -1.542% | -46.0% | $45.00 (0.000%) | LP fees $2.9270 + funding $0.0542 − hedge fees $0.1896 (155 trades); short 0.2888 vs LP 0.2633 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0136 (0.030%, 0.9%/yr) | 0.030% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0801 (0.178%, 5.3%/yr) | 0.178% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0653 (0.145%, 4.3%/yr) | 0.145% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 6.59% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0789 (0.175%, 5.2%/yr) | 0.175% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 8.50% realised 24h, HyperLend 6.59% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
