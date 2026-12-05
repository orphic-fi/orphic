# Paper book, junior strategies

Marked 2026-12-05T07:24:17Z, 13.61 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.83 | $1.9684 (4.358%, 116.9%/yr) | -5.171% | -138.7% | $44.95 (-0.479%) | in range -236650..-234640, 9 ranges, HYPE 59.83 |
| Nest ±20%, own rule | $42.72 | $1.2706 (2.824%, 75.7%/yr) | -5.069% | -136.0% | $44.78 (-0.486%) | in range -237970..-233900, 3 ranges, HYPE 59.83 |
| Project X 0.05% ±10%, own rule | $42.67 | $3.6779 (8.173%, 219.2%/yr) | -5.174% | -138.8% | $44.81 (-0.412%) | in range -236510..-234500, 9 ranges, HYPE 60.15 |
| Project X 0.05% ±20%, own rule | $43.34 | $1.8803 (4.179%, 112.1%/yr) | -3.686% | -98.9% | $44.81 (-0.412%) | in range -237910..-233850, 3 ranges, HYPE 60.15 |
| Project X 0.3% ±10%, own rule | $42.78 | $4.7488 (10.553%, 283.1%/yr) | -4.944% | -132.6% | $44.89 (-0.238%) | in range -236520..-234480, 9 ranges, HYPE 60.23 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.62 | $1.5491 (3.442%, 92.3%/yr) | -0.853% | -22.9% | $45.00 (0.000%) | LP fees $1.5849 + funding $0.0589 − hedge fees $0.0948 (119 trades); short 0.2973 vs LP 0.2765 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.55 | $3.8207 (8.490%, 227.8%/yr) | -0.994% | -26.7% | $45.00 (0.000%) | LP fees $3.9730 + funding $0.0698 − hedge fees $0.2221 (181 trades); short 0.3197 vs LP 0.2813 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0188 (-0.042%, -1.1%/yr) | -0.042% | -1.1% | $45.00 (0.000%) | Hypercore reports 8.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0914 (0.203%, 5.4%/yr) | 0.203% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0724 (0.161%, 4.3%/yr) | 0.161% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0901 (0.200%, 5.4%/yr) | 0.200% | 5.4% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.73% realised 24h, HyperLend 4.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
