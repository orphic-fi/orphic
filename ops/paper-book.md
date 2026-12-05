# Paper book, junior strategies

Marked 2026-12-05T10:57:25Z, 13.75 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.70 | $1.9959 (4.419%, 117.3%/yr) | -7.672% | -203.6% | $43.70 (-3.232%) | in range -236650..-234640, 9 ranges, HYPE 56.50 |
| Nest ±20%, own rule | $41.55 | $1.2862 (2.858%, 75.8%/yr) | -7.659% | -203.3% | $43.54 (-3.243%) | in range -237970..-233900, 3 ranges, HYPE 56.50 |
| Project X 0.05% ±10%, own rule | $41.27 | $3.7666 (8.370%, 222.1%/yr) | -8.298% | -220.2% | $43.50 (-3.327%) | in range -236510..-234500, 9 ranges, HYPE 56.61 |
| Project X 0.05% ±20%, own rule | $42.11 | $1.9109 (4.246%, 112.7%/yr) | -6.429% | -170.6% | $43.50 (-3.327%) | in range -237910..-233850, 3 ranges, HYPE 56.61 |
| Project X 0.3% ±10%, own rule | $41.35 | $4.8658 (10.813%, 286.9%/yr) | -8.114% | -215.3% | $43.53 (-3.273%) | in range -236520..-234480, 9 ranges, HYPE 56.56 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.62 | $1.5760 (3.502%, 92.9%/yr) | -0.845% | -22.4% | $45.00 (0.000%) | LP fees $1.6120 + funding $0.0596 − hedge fees $0.0956 (120 trades); short 0.3278 vs LP 0.3685 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.57 | $3.9218 (8.715%, 231.3%/yr) | -0.953% | -25.3% | $45.00 (0.000%) | LP fees $4.0761 + funding $0.0705 − hedge fees $0.2248 (184 trades); short 0.3841 vs LP 0.4719 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0164 (-0.036%, -1.0%/yr) | -0.036% | -1.0% | $45.00 (0.000%) | Hypercore reports 8.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0928 (0.206%, 5.5%/yr) | 0.206% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0739 (0.164%, 4.4%/yr) | 0.164% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 8.54% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0917 (0.204%, 5.4%/yr) | 0.204% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.07% realised 24h, HyperLend 8.54% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
