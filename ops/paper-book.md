# Paper book, junior strategies

Marked 2026-12-02T17:24:00Z, 11.02 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.52 | $1.7644 (3.907%, 129.4%/yr) | 0.787% | 26.1% | $47.23 (4.565%) | in range -234850..-232840, 5 ranges, HYPE 65.93 |
| Nest ±20%, own rule | $46.32 | $0.9419 (2.093%, 69.3%/yr) | 2.938% | 97.3% | $47.05 (4.566%) | in range -235920..-231850, 2 ranges, HYPE 65.93 |
| Project X 0.05% ±10%, own rule | $46.07 | $2.1633 (4.807%, 159.2%/yr) | 2.386% | 79.0% | $46.96 (4.354%) | in range -234910..-232900, 5 ranges, HYPE 65.93 |
| Project X 0.05% ±20%, own rule | $46.34 | $1.1094 (2.465%, 81.6%/yr) | 2.981% | 98.7% | $46.96 (4.354%) | in range -235870..-231810, 2 ranges, HYPE 65.93 |
| Project X 0.3% ±10%, own rule | $46.41 | $2.5895 (5.754%, 190.5%/yr) | 3.129% | 103.6% | $47.05 (4.561%) | in range -234840..-232800, 5 ranges, HYPE 66.04 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.8958 (1.991%, 65.9%/yr) | -0.492% | -16.3% | $45.00 (0.000%) | LP fees $0.9178 + funding $0.0425 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3627 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.02 | $2.0298 (4.511%, 149.4%/yr) | 0.042% | 1.4% | $45.00 (0.000%) | LP fees $2.1230 + funding $0.0494 − hedge fees $0.1426 (133 trades); short 0.4191 vs LP 0.4348 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0006 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0662 (0.147%, 4.9%/yr) | 0.147% | 4.9% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0587 (0.130%, 4.3%/yr) | 0.130% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 8.28% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0649 (0.144%, 4.8%/yr) | 0.144% | 4.8% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.68% realised 24h, HyperLend 8.28% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
