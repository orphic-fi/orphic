# Paper book, junior strategies

Marked 2026-11-30T08:18:25Z, 8.64 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.09 | $0.9949 (2.203%, 93.0%/yr) | 2.050% | 86.5% | $47.54 (5.265%) | in range -235650..-233640, 4 ranges, HYPE 66.78 |
| Nest ±20%, own rule | $47.34 | $0.5331 (1.185%, 50.0%/yr) | 5.208% | 219.9% | $47.37 (5.267%) | in range -237550..-233480, 1 range, HYPE 66.78 |
| Project X 0.05% ±10%, own rule | $46.73 | $1.6623 (3.694%, 156.0%/yr) | 3.853% | 162.7% | $47.23 (4.949%) | in range -235680..-233660, 4 ranges, HYPE 66.65 |
| Project X 0.05% ±20%, own rule | $47.57 | $0.8359 (1.858%, 78.4%/yr) | 5.704% | 240.9% | $47.23 (4.949%) | in range -237510..-233440, 1 range, HYPE 66.65 |
| Project X 0.3% ±10%, own rule | $47.06 | $1.9317 (4.293%, 181.3%/yr) | 4.575% | 193.2% | $47.34 (5.202%) | in range -235620..-233580, 4 ranges, HYPE 66.82 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.83 | $0.6810 (1.513%, 63.9%/yr) | -0.378% | -16.0% | $45.00 (0.000%) | LP fees $0.6966 + funding $0.0330 − hedge fees $0.0486 (66 trades); short 0.1761 vs LP 0.1800 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.88 | $1.5209 (3.380%, 142.7%/yr) | -0.256% | -10.8% | $45.00 (0.000%) | LP fees $1.5970 + funding $0.0384 − hedge fees $0.1146 (105 trades); short 0.2242 vs LP 0.2209 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0018 (-0.004%, -0.2%/yr) | -0.004% | -0.2% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0434 (0.096%, 4.1%/yr) | 0.096% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0443 (0.099%, 4.2%/yr) | 0.099% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0441 (0.098%, 4.1%/yr) | 0.098% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.98% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
