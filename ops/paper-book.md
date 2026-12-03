# Paper book, junior strategies

Marked 2026-12-03T17:34:30Z, 12.03 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.02 | $1.8914 (4.188%, 127.1%/yr) | -2.544% | -77.2% | $46.84 (3.703%) | in range -236260..-234240, 8 ranges, HYPE 64.89 |
| Nest ±20%, own rule | $43.74 | $1.0810 (2.402%, 72.9%/yr) | -2.808% | -85.2% | $46.67 (3.703%) | in range -237970..-233900, 3 ranges, HYPE 64.89 |
| Project X 0.05% ±10%, own rule | $44.10 | $2.6972 (5.994%, 181.9%/yr) | -2.002% | -60.7% | $46.83 (4.063%) | OUT -236630..-234620, 7 ranges, HYPE 65.58 |
| Project X 0.05% ±20%, own rule | $44.13 | $1.3991 (3.109%, 94.3%/yr) | -1.927% | -58.5% | $46.83 (4.063%) | in range -237910..-233850, 3 ranges, HYPE 65.58 |
| Project X 0.3% ±10%, own rule | $43.92 | $3.3040 (7.342%, 222.8%/yr) | -2.403% | -72.9% | $46.83 (4.063%) | in range -235620..-233520, 8 ranges, HYPE 65.44 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.58 | $1.1276 (2.506%, 76.0%/yr) | -0.943% | -28.6% | $45.00 (0.000%) | LP fees $1.1587 + funding $0.0478 − hedge fees $0.0788 (97 trades); short 0.1480 vs LP 0.1471 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.31 | $2.6030 (5.784%, 175.5%/yr) | -1.525% | -46.3% | $45.00 (0.000%) | LP fees $2.7330 + funding $0.0533 − hedge fees $0.1833 (151 trades); short 0.2825 vs LP 0.2782 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0094 (0.021%, 0.6%/yr) | 0.021% | 0.6% | $45.00 (0.000%) | Hypercore reports 11.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0788 (0.175%, 5.3%/yr) | 0.175% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0643 (0.143%, 4.3%/yr) | 0.143% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.90% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0776 (0.172%, 5.2%/yr) | 0.172% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.13% realised 24h, HyperLend 3.90% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
