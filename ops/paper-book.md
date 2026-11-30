# Paper book, junior strategies

Marked 2026-11-30T07:12:43Z, 8.60 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.23 | $0.9908 (2.194%, 93.1%/yr) | 2.366% | 100.4% | $47.76 (5.738%) | in range -235650..-233640, 4 ranges, HYPE 67.35 |
| Nest ±20%, own rule | $47.45 | $0.5310 (1.180%, 50.1%/yr) | 5.449% | 231.3% | $47.58 (5.741%) | in range -237550..-233480, 1 range, HYPE 67.35 |
| Project X 0.05% ±10%, own rule | $46.89 | $1.6574 (3.683%, 156.3%/yr) | 4.190% | 177.9% | $47.47 (5.496%) | in range -235680..-233660, 4 ranges, HYPE 67.31 |
| Project X 0.05% ±20%, own rule | $47.70 | $0.8364 (1.859%, 78.9%/yr) | 6.002% | 254.8% | $47.47 (5.496%) | in range -237510..-233440, 1 range, HYPE 67.31 |
| Project X 0.3% ±10%, own rule | $47.14 | $1.9263 (4.281%, 181.7%/yr) | 4.752% | 201.7% | $47.46 (5.477%) | in range -235620..-233580, 4 ranges, HYPE 67.15 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.82 | $0.6813 (1.514%, 64.3%/yr) | -0.390% | -16.6% | $45.00 (0.000%) | LP fees $0.6970 + funding $0.0329 − hedge fees $0.0486 (66 trades); short 0.1761 vs LP 0.1662 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.88 | $1.5166 (3.370%, 143.1%/yr) | -0.266% | -11.3% | $45.00 (0.000%) | LP fees $1.5926 + funding $0.0382 − hedge fees $0.1142 (104 trades); short 0.2132 vs LP 0.2072 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0021 (-0.005%, -0.2%/yr) | -0.005% | -0.2% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0432 (0.096%, 4.1%/yr) | 0.096% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0441 (0.098%, 4.2%/yr) | 0.098% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0439 (0.098%, 4.1%/yr) | 0.098% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.98% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
