# Paper book, junior strategies

Marked 2026-12-03T18:05:16Z, 12.05 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.96 | $1.8916 (4.188%, 126.8%/yr) | -2.665% | -80.7% | $46.67 (3.329%) | in range -236260..-234240, 8 ranges, HYPE 64.44 |
| Nest ±20%, own rule | $43.66 | $1.0830 (2.407%, 72.9%/yr) | -2.983% | -90.4% | $46.50 (3.328%) | in range -237970..-233900, 3 ranges, HYPE 64.44 |
| Project X 0.05% ±10%, own rule | $44.12 | $2.6969 (5.993%, 181.5%/yr) | -1.954% | -59.2% | $46.63 (3.631%) | in range -235650..-233630, 8 ranges, HYPE 65.05 |
| Project X 0.05% ±20%, own rule | $44.05 | $1.4026 (3.117%, 94.4%/yr) | -2.119% | -64.2% | $46.63 (3.631%) | in range -237910..-233850, 3 ranges, HYPE 65.05 |
| Project X 0.3% ±10%, own rule | $43.79 | $3.3124 (7.361%, 222.9%/yr) | -2.689% | -81.4% | $46.68 (3.729%) | in range -235620..-233520, 8 ranges, HYPE 65.03 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.58 | $1.1305 (2.512%, 76.1%/yr) | -0.942% | -28.5% | $45.00 (0.000%) | LP fees $1.1618 + funding $0.0478 − hedge fees $0.0792 (98 trades); short 0.1598 vs LP 0.1586 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.32 | $2.6102 (5.801%, 175.7%/yr) | -1.512% | -45.8% | $45.00 (0.000%) | LP fees $2.7401 + funding $0.0534 − hedge fees $0.1833 (151 trades); short 0.2825 vs LP 0.2947 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0090 (0.020%, 0.6%/yr) | 0.020% | 0.6% | $45.00 (0.000%) | Hypercore reports 11.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0789 (0.175%, 5.3%/yr) | 0.175% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0644 (0.143%, 4.3%/yr) | 0.143% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.90% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0777 (0.173%, 5.2%/yr) | 0.173% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 9.89% realised 24h, HyperLend 3.90% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
