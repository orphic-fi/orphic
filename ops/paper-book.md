# Paper book, junior strategies

Marked 2026-12-01T17:25:30Z, 10.02 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.67 | $1.5946 (3.531%, 128.6%/yr) | 3.332% | 121.3% | $48.24 (6.814%) | in range -234850..-232840, 5 ranges, HYPE 68.65 |
| Nest ±20%, own rule | $47.40 | $0.8523 (1.894%, 69.0%/yr) | 5.335% | 194.2% | $48.07 (6.819%) | in range -235920..-231850, 2 ranges, HYPE 68.65 |
| Project X 0.05% ±10%, own rule | $47.15 | $2.0235 (4.497%, 163.7%/yr) | 4.770% | 173.7% | $47.92 (6.482%) | in range -234910..-232900, 5 ranges, HYPE 68.51 |
| Project X 0.05% ±20%, own rule | $47.40 | $1.0406 (2.312%, 84.2%/yr) | 5.342% | 194.5% | $47.92 (6.482%) | in range -235870..-231810, 2 ranges, HYPE 68.51 |
| Project X 0.3% ±10%, own rule | $47.46 | $2.4199 (5.378%, 195.8%/yr) | 5.470% | 199.2% | $47.98 (6.613%) | in range -234840..-232800, 5 ranges, HYPE 68.52 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8380 (1.862%, 67.8%/yr) | -0.566% | -20.6% | $45.00 (0.000%) | LP fees $0.8649 + funding $0.0364 − hedge fees $0.0633 (86 trades); short 0.3085 vs LP 0.3135 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.8966 (4.215%, 153.5%/yr) | -0.101% | -3.7% | $45.00 (0.000%) | LP fees $1.9909 + funding $0.0426 − hedge fees $0.1369 (126 trades); short 0.3281 vs LP 0.3363 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0001 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0530 (0.118%, 4.3%/yr) | 0.118% | 4.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0521 (0.116%, 4.2%/yr) | 0.116% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 7.19% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0519 (0.115%, 4.2%/yr) | 0.115% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 6.40% realised 24h, HyperLend 7.19% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
