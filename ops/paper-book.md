# Paper book, junior strategies

Marked 2026-12-03T06:20:13Z, 11.56 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.69 | $1.8166 (4.022%, 127.0%/yr) | -5.470% | -172.7% | $45.16 (-0.012%) | in range -235820..-233800, 7 ranges, HYPE 60.39 |
| Nest ±20%, own rule | $43.39 | $0.9812 (2.180%, 68.8%/yr) | -3.570% | -112.7% | $44.99 (-0.018%) | in range -235920..-231850, 2 ranges, HYPE 60.39 |
| Project X 0.05% ±10%, own rule | $43.75 | $2.2855 (5.079%, 160.3%/yr) | -2.773% | -87.5% | $45.11 (0.249%) | in range -235770..-233760, 6 ranges, HYPE 60.95 |
| Project X 0.05% ±20%, own rule | $43.73 | $1.1667 (2.593%, 81.8%/yr) | -2.824% | -89.1% | $45.11 (0.249%) | in range -235870..-231810, 2 ranges, HYPE 60.95 |
| Project X 0.3% ±10%, own rule | $43.98 | $2.7456 (6.101%, 192.6%/yr) | -2.271% | -71.7% | $45.10 (0.229%) | in range -235740..-233640, 6 ranges, HYPE 60.80 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.71 | $0.9393 (2.087%, 65.9%/yr) | -0.646% | -20.4% | $45.00 (0.000%) | LP fees $0.9619 + funding $0.0450 − hedge fees $0.0676 (91 trades); short 0.4593 vs LP 0.4659 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.86 | $2.1449 (4.767%, 150.5%/yr) | -0.305% | -9.6% | $45.00 (0.000%) | LP fees $2.2491 + funding $0.0521 − hedge fees $0.1563 (141 trades); short 0.4397 vs LP 0.4574 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0024 (-0.005%, -0.2%/yr) | -0.005% | -0.2% | $45.00 (0.000%) | Hypercore reports 10.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0746 (0.166%, 5.2%/yr) | 0.166% | 5.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0621 (0.138%, 4.4%/yr) | 0.138% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.80% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0733 (0.163%, 5.1%/yr) | 0.163% | 5.1% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.00% realised 24h, HyperLend 3.80% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
