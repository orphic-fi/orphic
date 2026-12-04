# Paper book, junior strategies

Marked 2026-12-04T16:53:06Z, 13.00 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.65 | $1.9025 (4.212%, 118.3%/yr) | -3.351% | -94.1% | $45.78 (1.374%) | in range -236260..-234240, 8 ranges, HYPE 62.07 |
| Nest ±20%, own rule | $43.23 | $1.1674 (2.594%, 72.8%/yr) | -3.924% | -110.2% | $45.62 (1.370%) | in range -237970..-233900, 3 ranges, HYPE 62.07 |
| Project X 0.05% ±10%, own rule | $43.43 | $3.1685 (7.041%, 197.7%/yr) | -3.479% | -97.7% | $45.58 (1.282%) | in range -235650..-233630, 8 ranges, HYPE 62.20 |
| Project X 0.05% ±20%, own rule | $43.67 | $1.6311 (3.625%, 101.8%/yr) | -2.966% | -83.3% | $45.58 (1.282%) | in range -237910..-233850, 3 ranges, HYPE 62.20 |
| Project X 0.3% ±10%, own rule | $43.19 | $3.9545 (8.788%, 246.7%/yr) | -4.030% | -113.1% | $45.58 (1.297%) | in range -235620..-233520, 8 ranges, HYPE 62.09 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.3267 (2.948%, 82.8%/yr) | -1.082% | -30.4% | $45.00 (0.000%) | LP fees $1.3642 + funding $0.0524 − hedge fees $0.0898 (113 trades); short 0.2236 vs LP 0.2251 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.34 | $3.1382 (6.974%, 195.8%/yr) | -1.461% | -41.0% | $45.00 (0.000%) | LP fees $3.2807 + funding $0.0618 − hedge fees $0.2043 (168 trades); short 0.4094 vs LP 0.4241 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0169 (0.038%, 1.1%/yr) | 0.038% | 1.1% | $45.00 (0.000%) | Hypercore reports 12.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0858 (0.191%, 5.4%/yr) | 0.191% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0692 (0.154%, 4.3%/yr) | 0.154% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.86% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0846 (0.188%, 5.3%/yr) | 0.188% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.81% realised 24h, HyperLend 3.86% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
