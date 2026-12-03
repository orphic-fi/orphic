# Paper book, junior strategies

Marked 2026-12-03T16:51:21Z, 12.00 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.01 | $1.8911 (4.187%, 127.4%/yr) | -2.545% | -77.4% | $46.85 (3.732%) | in range -236260..-234240, 8 ranges, HYPE 64.92 |
| Nest ±20%, own rule | $43.74 | $1.0789 (2.397%, 72.9%/yr) | -2.799% | -85.1% | $46.68 (3.732%) | in range -237970..-233900, 3 ranges, HYPE 64.92 |
| Project X 0.05% ±10%, own rule | $44.10 | $2.6971 (5.994%, 182.3%/yr) | -2.004% | -60.9% | $46.82 (4.040%) | OUT -236630..-234620, 7 ranges, HYPE 65.55 |
| Project X 0.05% ±20%, own rule | $44.12 | $1.3935 (3.097%, 94.2%/yr) | -1.950% | -59.3% | $46.82 (4.040%) | in range -237910..-233850, 3 ranges, HYPE 65.55 |
| Project X 0.3% ±10%, own rule | $43.98 | $3.2957 (7.324%, 222.8%/yr) | -2.259% | -68.7% | $46.91 (4.248%) | in range -235620..-233520, 8 ranges, HYPE 65.66 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.57 | $1.1228 (2.495%, 75.9%/yr) | -0.953% | -29.0% | $45.00 (0.000%) | LP fees $1.1536 + funding $0.0480 − hedge fees $0.0788 (97 trades); short 0.1480 vs LP 0.1477 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.31 | $2.5965 (5.770%, 175.5%/yr) | -1.544% | -47.0% | $45.00 (0.000%) | LP fees $2.7261 + funding $0.0537 − hedge fees $0.1833 (151 trades); short 0.2825 vs LP 0.2690 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0101 (0.022%, 0.7%/yr) | 0.022% | 0.7% | $45.00 (0.000%) | Hypercore reports 11.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0786 (0.175%, 5.3%/yr) | 0.175% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0642 (0.143%, 4.3%/yr) | 0.143% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.90% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0774 (0.172%, 5.2%/yr) | 0.172% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.47% realised 24h, HyperLend 3.90% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
