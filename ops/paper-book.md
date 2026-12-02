# Paper book, junior strategies

Marked 2026-12-02T23:54:50Z, 11.29 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.59 | $1.7896 (3.962%, 128.1%/yr) | -1.271% | -41.1% | $46.67 (3.333%) | in range -235470..-233450, 6 ranges, HYPE 64.44 |
| Nest ±20%, own rule | $45.62 | $0.9603 (2.134%, 69.0%/yr) | 1.383% | 44.7% | $46.50 (3.333%) | in range -235920..-231850, 2 ranges, HYPE 64.44 |
| Project X 0.05% ±10%, own rule | $45.17 | $2.2044 (4.899%, 158.3%/yr) | 0.369% | 11.9% | $46.35 (3.002%) | in range -234910..-232900, 5 ranges, HYPE 64.29 |
| Project X 0.05% ±20%, own rule | $45.56 | $1.1297 (2.510%, 81.1%/yr) | 1.234% | 39.9% | $46.35 (3.002%) | in range -235870..-231810, 2 ranges, HYPE 64.29 |
| Project X 0.3% ±10%, own rule | $45.51 | $2.6483 (5.885%, 190.2%/yr) | 1.144% | 37.0% | $46.43 (3.183%) | in range -235740..-233640, 6 ranges, HYPE 64.37 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.77 | $0.9125 (2.028%, 65.5%/yr) | -0.503% | -16.3% | $45.00 (0.000%) | LP fees $0.9334 + funding $0.0442 − hedge fees $0.0651 (89 trades); short 0.3708 vs LP 0.3954 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.99 | $2.0704 (4.601%, 148.7%/yr) | -0.014% | -0.5% | $45.00 (0.000%) | LP fees $2.1690 + funding $0.0515 − hedge fees $0.1501 (137 trades); short 0.2905 vs LP 0.2977 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0016 (-0.004%, -0.1%/yr) | -0.004% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0706 (0.157%, 5.1%/yr) | 0.157% | 5.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0608 (0.135%, 4.4%/yr) | 0.135% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 4.25% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0693 (0.154%, 5.0%/yr) | 0.154% | 5.0% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.11% realised 24h, HyperLend 4.25% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
