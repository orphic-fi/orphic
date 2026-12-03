# Paper book, junior strategies

Marked 2026-12-03T11:18:49Z, 11.77 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.34 | $1.8849 (4.174%, 129.4%/yr) | -6.256% | -194.0% | $44.70 (-1.028%) | in range -236260..-234240, 8 ranges, HYPE 59.16 |
| Nest ±20%, own rule | $42.67 | $1.0314 (2.292%, 71.1%/yr) | -5.179% | -160.6% | $44.53 (-1.036%) | in range -235920..-231850, 2 ranges, HYPE 59.16 |
| Project X 0.05% ±10%, own rule | $43.22 | $2.4273 (5.394%, 167.3%/yr) | -3.952% | -122.5% | $44.67 (-0.738%) | in range -235770..-233760, 6 ranges, HYPE 59.75 |
| Project X 0.05% ±20%, own rule | $43.05 | $1.2357 (2.746%, 85.2%/yr) | -4.323% | -134.1% | $44.67 (-0.738%) | in range -235870..-231810, 2 ranges, HYPE 59.75 |
| Project X 0.3% ±10%, own rule | $42.85 | $2.9330 (6.518%, 202.1%/yr) | -4.776% | -148.1% | $44.68 (-0.711%) | in range -236820..-234780, 7 ranges, HYPE 59.66 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.9956 (2.212%, 68.6%/yr) | -0.563% | -17.5% | $45.00 (0.000%) | LP fees $1.0150 + funding $0.0490 − hedge fees $0.0685 (92 trades); short 0.4902 vs LP 0.4930 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.60 | $2.2981 (5.107%, 158.4%/yr) | -0.883% | -27.4% | $45.00 (0.000%) | LP fees $2.4076 + funding $0.0547 − hedge fees $0.1642 (146 trades); short 0.2045 vs LP 0.2292 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0053 (0.012%, 0.4%/yr) | 0.012% | 0.4% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0771 (0.171%, 5.3%/yr) | 0.171% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0631 (0.140%, 4.3%/yr) | 0.140% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0759 (0.169%, 5.2%/yr) | 0.169% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.94% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
