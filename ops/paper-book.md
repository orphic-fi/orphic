# Paper book, junior strategies

Marked 2026-12-02T14:22:36Z, 10.90 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.72 | $1.7364 (3.845%, 128.8%/yr) | 1.233% | 41.3% | $47.38 (4.916%) | in range -234850..-232840, 5 ranges, HYPE 66.36 |
| Nest ±20%, own rule | $46.50 | $0.9272 (2.060%, 69.0%/yr) | 3.337% | 111.8% | $47.21 (4.918%) | in range -235920..-231850, 2 ranges, HYPE 66.36 |
| Project X 0.05% ±10%, own rule | $46.35 | $2.1299 (4.733%, 158.5%/yr) | 2.989% | 100.1% | $47.18 (4.838%) | in range -234910..-232900, 5 ranges, HYPE 66.52 |
| Project X 0.05% ±20%, own rule | $46.60 | $1.0929 (2.429%, 81.4%/yr) | 3.548% | 118.8% | $47.18 (4.838%) | in range -235870..-231810, 2 ranges, HYPE 66.52 |
| Project X 0.3% ±10%, own rule | $46.53 | $2.5390 (5.642%, 189.0%/yr) | 3.391% | 113.6% | $47.17 (4.815%) | in range -234840..-232800, 5 ranges, HYPE 66.35 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.77 | $0.8823 (1.961%, 65.7%/yr) | -0.510% | -17.1% | $45.00 (0.000%) | LP fees $0.9052 + funding $0.0416 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3513 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.00 | $1.9913 (4.425%, 148.2%/yr) | 0.007% | 0.2% | $45.00 (0.000%) | LP fees $2.0837 + funding $0.0484 − hedge fees $0.1408 (131 trades); short 0.4005 vs LP 0.4222 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0003 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0640 (0.142%, 4.8%/yr) | 0.142% | 4.8% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0575 (0.128%, 4.3%/yr) | 0.128% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 6.55% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0627 (0.139%, 4.7%/yr) | 0.139% | 4.7% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.24% realised 24h, HyperLend 6.55% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
