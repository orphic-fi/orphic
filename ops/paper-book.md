# Paper book, junior strategies

Marked 2026-12-01T18:41:24Z, 10.08 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.82 | $1.6069 (3.558%, 128.9%/yr) | 3.667% | 132.8% | $48.37 (7.091%) | in range -234850..-232840, 5 ranges, HYPE 68.99 |
| Nest ±20%, own rule | $47.54 | $0.8588 (1.908%, 69.1%/yr) | 5.640% | 204.3% | $48.19 (7.096%) | in range -235920..-231850, 2 ranges, HYPE 68.99 |
| Project X 0.05% ±10%, own rule | $47.35 | $2.0323 (4.516%, 163.6%/yr) | 5.233% | 189.5% | $48.11 (6.900%) | in range -234910..-232900, 5 ranges, HYPE 69.02 |
| Project X 0.05% ±20%, own rule | $47.61 | $1.0448 (2.322%, 84.1%/yr) | 5.804% | 210.2% | $48.11 (6.900%) | in range -235870..-231810, 2 ranges, HYPE 69.02 |
| Project X 0.3% ±10%, own rule | $47.65 | $2.4277 (5.395%, 195.4%/yr) | 5.889% | 213.3% | $48.14 (6.968%) | in range -234840..-232800, 5 ranges, HYPE 68.95 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8415 (1.870%, 67.7%/yr) | -0.558% | -20.2% | $45.00 (0.000%) | LP fees $0.8681 + funding $0.0367 − hedge fees $0.0633 (86 trades); short 0.3085 vs LP 0.3042 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.96 | $1.9030 (4.229%, 153.2%/yr) | -0.088% | -3.2% | $45.00 (0.000%) | LP fees $1.9970 + funding $0.0428 − hedge fees $0.1369 (126 trades); short 0.3281 vs LP 0.3200 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0001 (0.000%, 0.0%/yr) | 0.000% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0537 (0.119%, 4.3%/yr) | 0.119% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0525 (0.117%, 4.2%/yr) | 0.117% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.72% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0524 (0.116%, 4.2%/yr) | 0.116% | 4.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.70% realised 24h, HyperLend 5.72% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
