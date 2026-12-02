# Paper book, junior strategies

Marked 2026-12-02T10:22:28Z, 10.73 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.49 | $1.7239 (3.817%, 129.8%/yr) | 0.725% | 24.7% | $47.24 (4.586%) | in range -234850..-232840, 5 ranges, HYPE 65.96 |
| Nest ±20%, own rule | $46.31 | $0.9205 (2.046%, 69.6%/yr) | 2.916% | 99.2% | $47.06 (4.587%) | in range -235920..-231850, 2 ranges, HYPE 65.96 |
| Project X 0.05% ±10%, own rule | $46.16 | $2.1134 (4.696%, 159.8%/yr) | 2.586% | 88.0% | $47.06 (4.573%) | in range -234910..-232900, 5 ranges, HYPE 66.20 |
| Project X 0.05% ±20%, own rule | $46.44 | $1.0849 (2.411%, 82.0%/yr) | 3.202% | 108.9% | $47.06 (4.573%) | in range -235870..-231810, 2 ranges, HYPE 66.20 |
| Project X 0.3% ±10%, own rule | $46.44 | $2.5225 (5.606%, 190.7%/yr) | 3.202% | 108.9% | $47.12 (4.711%) | in range -234840..-232800, 5 ranges, HYPE 66.22 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.76 | $0.8756 (1.946%, 66.2%/yr) | -0.529% | -18.0% | $45.00 (0.000%) | LP fees $0.8990 + funding $0.0411 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3574 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.01 | $1.9788 (4.397%, 149.6%/yr) | 0.015% | 0.5% | $45.00 (0.000%) | LP fees $2.0708 + funding $0.0479 − hedge fees $0.1399 (130 trades); short 0.4294 vs LP 0.4271 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0001 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0619 (0.138%, 4.7%/yr) | 0.138% | 4.7% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0564 (0.125%, 4.3%/yr) | 0.125% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.88% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0606 (0.135%, 4.6%/yr) | 0.135% | 4.6% | $45.00 (0.000%) | in felix, 2 moves; Felix 9.93% realised 24h, HyperLend 5.88% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
