# Paper book, junior strategies

Marked 2026-12-02T16:53:19Z, 11.00 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.89 | $1.7606 (3.898%, 129.3%/yr) | 1.615% | 53.6% | $47.49 (5.148%) | in range -234850..-232840, 5 ranges, HYPE 66.64 |
| Nest ±20%, own rule | $46.64 | $0.9399 (2.089%, 69.3%/yr) | 3.645% | 120.9% | $47.32 (5.150%) | in range -235920..-231850, 2 ranges, HYPE 66.64 |
| Project X 0.05% ±10%, own rule | $46.45 | $2.1618 (4.804%, 159.4%/yr) | 3.228% | 107.1% | $47.23 (4.962%) | in range -234910..-232900, 5 ranges, HYPE 66.67 |
| Project X 0.05% ±20%, own rule | $46.68 | $1.1085 (2.463%, 81.7%/yr) | 3.735% | 123.9% | $47.23 (4.962%) | in range -235870..-231810, 2 ranges, HYPE 66.67 |
| Project X 0.3% ±10%, own rule | $46.82 | $2.5835 (5.741%, 190.5%/yr) | 4.051% | 134.4% | $47.34 (5.211%) | in range -234840..-232800, 5 ranges, HYPE 66.83 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.8949 (1.989%, 66.0%/yr) | -0.481% | -16.0% | $45.00 (0.000%) | LP fees $0.9172 + funding $0.0422 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3485 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.01 | $2.0248 (4.499%, 149.3%/yr) | 0.027% | 0.9% | $45.00 (0.000%) | LP fees $2.1183 + funding $0.0491 − hedge fees $0.1426 (133 trades); short 0.4191 vs LP 0.4033 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0004 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0657 (0.146%, 4.8%/yr) | 0.146% | 4.8% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0585 (0.130%, 4.3%/yr) | 0.130% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 8.28% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0645 (0.143%, 4.8%/yr) | 0.143% | 4.8% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.54% realised 24h, HyperLend 8.28% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
