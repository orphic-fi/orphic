# Paper book, junior strategies

Marked 2026-12-02T09:08:26Z, 10.68 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.74 | $1.7203 (3.809%, 130.2%/yr) | 1.285% | 43.9% | $47.41 (4.979%) | in range -234850..-232840, 5 ranges, HYPE 66.43 |
| Nest ±20%, own rule | $46.53 | $0.9186 (2.041%, 69.8%/yr) | 3.394% | 116.0% | $47.24 (4.980%) | in range -235920..-231850, 2 ranges, HYPE 66.43 |
| Project X 0.05% ±10%, own rule | $46.42 | $2.1081 (4.685%, 160.1%/yr) | 3.154% | 107.8% | $47.25 (4.996%) | in range -234910..-232900, 5 ranges, HYPE 66.71 |
| Project X 0.05% ±20%, own rule | $46.67 | $1.0822 (2.405%, 82.2%/yr) | 3.717% | 127.1% | $47.25 (4.996%) | in range -235870..-231810, 2 ranges, HYPE 66.71 |
| Project X 0.3% ±10%, own rule | $46.77 | $2.5143 (5.587%, 191.0%/yr) | 3.943% | 134.8% | $47.36 (5.244%) | in range -234840..-232800, 5 ranges, HYPE 66.87 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.76 | $0.8733 (1.941%, 66.3%/yr) | -0.529% | -18.1% | $45.00 (0.000%) | LP fees $0.8969 + funding $0.0408 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3475 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.01 | $1.9729 (4.384%, 149.9%/yr) | 0.023% | 0.8% | $45.00 (0.000%) | LP fees $2.0645 + funding $0.0475 − hedge fees $0.1391 (129 trades); short 0.4011 vs LP 0.4013 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0002 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0613 (0.136%, 4.7%/yr) | 0.136% | 4.7% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0560 (0.124%, 4.3%/yr) | 0.124% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0600 (0.133%, 4.6%/yr) | 0.133% | 4.6% | $45.00 (0.000%) | in felix, 2 moves; Felix 9.83% realised 24h, HyperLend 5.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
