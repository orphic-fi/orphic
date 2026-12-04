# Paper book, junior strategies

Marked 2026-12-04T01:39:00Z, 12.37 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.04 | $1.8959 (4.198%, 123.9%/yr) | -2.496% | -73.7% | $46.68 (3.365%) | in range -236260..-234240, 8 ranges, HYPE 64.48 |
| Nest ±20%, own rule | $43.70 | $1.1165 (2.481%, 73.2%/yr) | -2.891% | -85.3% | $46.51 (3.364%) | in range -237970..-233900, 3 ranges, HYPE 64.48 |
| Project X 0.05% ±10%, own rule | $44.32 | $2.8809 (6.402%, 189.0%/yr) | -1.502% | -44.3% | $46.66 (3.680%) | in range -235650..-233630, 8 ranges, HYPE 65.11 |
| Project X 0.05% ±20%, own rule | $44.15 | $1.4932 (3.318%, 97.9%/yr) | -1.895% | -55.9% | $46.66 (3.680%) | in range -237910..-233850, 3 ranges, HYPE 65.11 |
| Project X 0.3% ±10%, own rule | $44.08 | $3.5882 (7.974%, 235.3%/yr) | -2.037% | -60.1% | $46.70 (3.772%) | in range -235620..-233520, 8 ranges, HYPE 65.09 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.2074 (2.683%, 79.2%/yr) | -1.029% | -30.4% | $45.00 (0.000%) | LP fees $1.2420 + funding $0.0486 − hedge fees $0.0832 (103 trades); short 0.1559 vs LP 0.1579 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.35 | $2.8365 (6.303%, 186.0%/yr) | -1.442% | -42.6% | $45.00 (0.000%) | LP fees $2.9723 + funding $0.0549 − hedge fees $0.1907 (157 trades); short 0.2837 vs LP 0.2944 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0142 (0.032%, 0.9%/yr) | 0.032% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0810 (0.180%, 5.3%/yr) | 0.180% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0661 (0.147%, 4.3%/yr) | 0.147% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.38% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0797 (0.177%, 5.2%/yr) | 0.177% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 7.58% realised 24h, HyperLend 4.38% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
