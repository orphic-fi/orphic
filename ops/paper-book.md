# Paper book, junior strategies

Marked 2026-12-01T15:06:57Z, 9.93 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.00 | $1.5659 (3.467%, 127.5%/yr) | 4.075% | 149.8% | $48.58 (7.567%) | in range -234850..-232840, 5 ranges, HYPE 69.56 |
| Nest ±20%, own rule | $47.74 | $0.8371 (1.860%, 68.4%/yr) | 6.081% | 223.6% | $48.41 (7.572%) | in range -235920..-231850, 2 ranges, HYPE 69.56 |
| Project X 0.05% ±10%, own rule | $47.48 | $1.9943 (4.432%, 162.9%/yr) | 5.514% | 202.7% | $48.27 (7.267%) | in range -234910..-232900, 5 ranges, HYPE 69.46 |
| Project X 0.05% ±20%, own rule | $47.77 | $1.0262 (2.280%, 83.8%/yr) | 6.148% | 226.0% | $48.27 (7.267%) | in range -235870..-231810, 2 ranges, HYPE 69.46 |
| Project X 0.3% ±10%, own rule | $47.88 | $2.3874 (5.305%, 195.1%/yr) | 6.389% | 234.9% | $48.39 (7.526%) | in range -234840..-232800, 5 ranges, HYPE 69.63 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8271 (1.838%, 67.6%/yr) | -0.563% | -20.7% | $45.00 (0.000%) | LP fees $0.8538 + funding $0.0359 − hedge fees $0.0626 (85 trades); short 0.2853 vs LP 0.2961 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.8725 (4.161%, 153.0%/yr) | -0.116% | -4.3% | $45.00 (0.000%) | LP fees $1.9656 + funding $0.0421 − hedge fees $0.1351 (124 trades); short 0.2727 vs LP 0.2944 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0003 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0518 (0.115%, 4.2%/yr) | 0.115% | 4.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0512 (0.114%, 4.2%/yr) | 0.114% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 7.52% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0510 (0.113%, 4.2%/yr) | 0.113% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 5.72% realised 24h, HyperLend 7.52% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
