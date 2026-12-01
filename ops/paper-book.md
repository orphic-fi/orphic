# Paper book, junior strategies

Marked 2026-12-01T16:54:44Z, 10.00 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.78 | $1.5884 (3.517%, 128.3%/yr) | 3.581% | 130.7% | $48.35 (7.051%) | in range -234850..-232840, 5 ranges, HYPE 68.94 |
| Nest ±20%, own rule | $47.51 | $0.8490 (1.887%, 68.8%/yr) | 5.577% | 203.5% | $48.18 (7.056%) | in range -235920..-231850, 2 ranges, HYPE 68.94 |
| Project X 0.05% ±10%, own rule | $47.28 | $2.0196 (4.488%, 163.8%/yr) | 5.068% | 184.9% | $48.05 (6.768%) | in range -234910..-232900, 5 ranges, HYPE 68.86 |
| Project X 0.05% ±20%, own rule | $47.54 | $1.0386 (2.308%, 84.2%/yr) | 5.649% | 206.1% | $48.05 (6.768%) | in range -235870..-231810, 2 ranges, HYPE 68.86 |
| Project X 0.3% ±10%, own rule | $47.55 | $2.4178 (5.373%, 196.1%/yr) | 5.669% | 206.9% | $48.06 (6.791%) | in range -234840..-232800, 5 ranges, HYPE 68.74 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8369 (1.860%, 67.9%/yr) | -0.563% | -20.5% | $45.00 (0.000%) | LP fees $0.8634 + funding $0.0361 − hedge fees $0.0626 (85 trades); short 0.2853 vs LP 0.3071 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.8959 (4.213%, 153.7%/yr) | -0.101% | -3.7% | $45.00 (0.000%) | LP fees $1.9893 + funding $0.0423 − hedge fees $0.1356 (125 trades); short 0.2889 vs LP 0.3281 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0009 (0.002%, 0.1%/yr) | 0.002% | 0.1% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0527 (0.117%, 4.3%/yr) | 0.117% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0519 (0.115%, 4.2%/yr) | 0.115% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 7.20% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0517 (0.115%, 4.2%/yr) | 0.115% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 6.23% realised 24h, HyperLend 7.20% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
