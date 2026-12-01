# Paper book, junior strategies

Marked 2026-12-01T15:37:47Z, 9.95 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.95 | $1.5720 (3.481%, 127.7%/yr) | 3.950% | 144.9% | $48.52 (7.432%) | in range -234850..-232840, 5 ranges, HYPE 69.40 |
| Nest ±20%, own rule | $47.68 | $0.8404 (1.868%, 68.5%/yr) | 5.952% | 218.3% | $48.35 (7.438%) | in range -235920..-231850, 2 ranges, HYPE 69.40 |
| Project X 0.05% ±10%, own rule | $47.50 | $2.0044 (4.454%, 163.4%/yr) | 5.557% | 203.9% | $48.28 (7.288%) | in range -234910..-232900, 5 ranges, HYPE 69.49 |
| Project X 0.05% ±20%, own rule | $47.78 | $1.0311 (2.291%, 84.1%/yr) | 6.181% | 226.8% | $48.28 (7.288%) | in range -235870..-231810, 2 ranges, HYPE 69.49 |
| Project X 0.3% ±10%, own rule | $47.80 | $2.3991 (5.331%, 195.6%/yr) | 6.233% | 228.7% | $48.31 (7.348%) | in range -234840..-232800, 5 ranges, HYPE 69.41 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8309 (1.846%, 67.7%/yr) | -0.554% | -20.3% | $45.00 (0.000%) | LP fees $0.8576 + funding $0.0359 − hedge fees $0.0626 (85 trades); short 0.2853 vs LP 0.2956 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.8817 (4.182%, 153.4%/yr) | -0.108% | -4.0% | $45.00 (0.000%) | LP fees $1.9747 + funding $0.0421 − hedge fees $0.1351 (124 trades); short 0.2727 vs LP 0.3025 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0005 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0520 (0.116%, 4.2%/yr) | 0.116% | 4.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0514 (0.114%, 4.2%/yr) | 0.114% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 7.53% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0512 (0.114%, 4.2%/yr) | 0.114% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 5.85% realised 24h, HyperLend 7.53% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
