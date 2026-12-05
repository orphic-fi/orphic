# Paper book, junior strategies

Marked 2026-12-05T10:42:05Z, 13.74 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.83 | $1.9918 (4.410%, 117.1%/yr) | -7.376% | -195.9% | $43.82 (-2.970%) | in range -236650..-234640, 9 ranges, HYPE 56.81 |
| Nest ±20%, own rule | $41.68 | $1.2839 (2.853%, 75.8%/yr) | -7.384% | -196.1% | $43.66 (-2.981%) | in range -237970..-233900, 3 ranges, HYPE 56.81 |
| Project X 0.05% ±10%, own rule | $41.37 | $3.7486 (8.330%, 221.2%/yr) | -8.068% | -214.3% | $43.59 (-3.136%) | in range -236510..-234500, 9 ranges, HYPE 56.84 |
| Project X 0.05% ±20%, own rule | $42.19 | $1.9029 (4.229%, 112.3%/yr) | -6.237% | -165.6% | $43.59 (-3.136%) | in range -237910..-233850, 3 ranges, HYPE 56.84 |
| Project X 0.3% ±10%, own rule | $41.54 | $4.8398 (10.755%, 285.6%/yr) | -7.684% | -204.1% | $43.68 (-2.922%) | in range -236520..-234480, 9 ranges, HYPE 56.98 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.62 | $1.5689 (3.487%, 92.6%/yr) | -0.844% | -22.4% | $45.00 (0.000%) | LP fees $1.6049 + funding $0.0596 − hedge fees $0.0956 (120 trades); short 0.3278 vs LP 0.3621 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.58 | $3.8989 (8.664%, 230.1%/yr) | -0.937% | -24.9% | $45.00 (0.000%) | LP fees $4.0532 + funding $0.0705 − hedge fees $0.2248 (184 trades); short 0.3841 vs LP 0.4489 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0170 (-0.038%, -1.0%/yr) | -0.038% | -1.0% | $45.00 (0.000%) | Hypercore reports 8.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0927 (0.206%, 5.5%/yr) | 0.206% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0738 (0.164%, 4.4%/yr) | 0.164% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 9.30% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0916 (0.203%, 5.4%/yr) | 0.203% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.04% realised 24h, HyperLend 9.30% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
