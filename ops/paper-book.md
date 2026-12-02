# Paper book, junior strategies

Marked 2026-12-02T23:39:32Z, 11.28 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.57 | $1.7896 (3.962%, 128.2%/yr) | -1.306% | -42.3% | $46.66 (3.313%) | in range -235470..-233450, 6 ranges, HYPE 64.42 |
| Nest ±20%, own rule | $45.61 | $0.9598 (2.133%, 69.0%/yr) | 1.354% | 43.8% | $46.49 (3.312%) | in range -235920..-231850, 2 ranges, HYPE 64.42 |
| Project X 0.05% ±10%, own rule | $45.20 | $2.2029 (4.895%, 158.4%/yr) | 0.444% | 14.4% | $46.37 (3.049%) | in range -234910..-232900, 5 ranges, HYPE 64.35 |
| Project X 0.05% ±20%, own rule | $45.58 | $1.1290 (2.509%, 81.2%/yr) | 1.297% | 42.0% | $46.37 (3.049%) | in range -235870..-231810, 2 ranges, HYPE 64.35 |
| Project X 0.3% ±10%, own rule | $45.54 | $2.6475 (5.883%, 190.3%/yr) | 1.206% | 39.0% | $46.46 (3.249%) | in range -235740..-233640, 6 ranges, HYPE 64.45 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.77 | $0.9119 (2.026%, 65.6%/yr) | -0.502% | -16.2% | $45.00 (0.000%) | LP fees $0.9329 + funding $0.0442 − hedge fees $0.0651 (89 trades); short 0.3708 vs LP 0.3942 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.99 | $2.0698 (4.600%, 148.8%/yr) | -0.014% | -0.5% | $45.00 (0.000%) | LP fees $2.1684 + funding $0.0515 − hedge fees $0.1501 (137 trades); short 0.2905 vs LP 0.2943 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0017 (-0.004%, -0.1%/yr) | -0.004% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0704 (0.156%, 5.1%/yr) | 0.156% | 5.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0608 (0.135%, 4.4%/yr) | 0.135% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.96% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0692 (0.154%, 5.0%/yr) | 0.154% | 5.0% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.07% realised 24h, HyperLend 3.96% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
