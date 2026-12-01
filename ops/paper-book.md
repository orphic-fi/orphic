# Paper book, junior strategies

Marked 2026-12-01T15:22:22Z, 9.94 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.83 | $1.5695 (3.475%, 127.6%/yr) | 3.679% | 135.1% | $48.41 (7.181%) | in range -234850..-232840, 5 ranges, HYPE 69.10 |
| Nest ±20%, own rule | $47.56 | $0.8391 (1.865%, 68.5%/yr) | 5.691% | 209.0% | $48.23 (7.187%) | in range -235920..-231850, 2 ranges, HYPE 69.10 |
| Project X 0.05% ±10%, own rule | $47.32 | $2.0001 (4.445%, 163.2%/yr) | 5.155% | 189.3% | $48.10 (6.894%) | in range -234910..-232900, 5 ranges, HYPE 69.01 |
| Project X 0.05% ±20%, own rule | $47.59 | $1.0291 (2.287%, 84.0%/yr) | 5.763% | 211.6% | $48.10 (6.894%) | in range -235870..-231810, 2 ranges, HYPE 69.01 |
| Project X 0.3% ±10%, own rule | $47.60 | $2.3938 (5.320%, 195.4%/yr) | 5.788% | 212.6% | $48.13 (6.946%) | in range -234840..-232800, 5 ranges, HYPE 68.93 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.74 | $0.8293 (1.843%, 67.7%/yr) | -0.573% | -21.0% | $45.00 (0.000%) | LP fees $0.8560 + funding $0.0359 − hedge fees $0.0626 (85 trades); short 0.2853 vs LP 0.3043 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.93 | $1.8775 (4.172%, 153.2%/yr) | -0.159% | -5.8% | $45.00 (0.000%) | LP fees $1.9706 + funding $0.0421 − hedge fees $0.1351 (124 trades); short 0.2727 vs LP 0.3208 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0006 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0519 (0.115%, 4.2%/yr) | 0.115% | 4.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0513 (0.114%, 4.2%/yr) | 0.114% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 7.53% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0511 (0.114%, 4.2%/yr) | 0.114% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 5.78% realised 24h, HyperLend 7.53% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
