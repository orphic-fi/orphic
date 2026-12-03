# Paper book, junior strategies

Marked 2026-12-03T06:35:34Z, 11.57 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.50 | $1.8259 (4.043%, 127.5%/yr) | -3.678% | -116.0% | $45.78 (1.357%) | in range -235820..-233800, 7 ranges, HYPE 62.05 |
| Nest ±20%, own rule | $44.37 | $0.9860 (2.191%, 69.1%/yr) | -1.392% | -43.9% | $45.61 (1.353%) | in range -235920..-231850, 2 ranges, HYPE 62.05 |
| Project X 0.05% ±10%, own rule | $44.49 | $2.2973 (5.105%, 161.0%/yr) | -1.139% | -35.9% | $45.67 (1.480%) | in range -235770..-233760, 6 ranges, HYPE 62.44 |
| Project X 0.05% ±20%, own rule | $44.61 | $1.1740 (2.609%, 82.3%/yr) | -0.872% | -27.5% | $45.67 (1.480%) | in range -235870..-231810, 2 ranges, HYPE 62.44 |
| Project X 0.3% ±10%, own rule | $44.79 | $2.7664 (6.148%, 193.9%/yr) | -0.476% | -15.0% | $45.67 (1.499%) | in range -235740..-233640, 6 ranges, HYPE 62.33 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.70 | $0.9449 (2.100%, 66.2%/yr) | -0.668% | -21.1% | $45.00 (0.000%) | LP fees $0.9676 + funding $0.0450 − hedge fees $0.0676 (91 trades); short 0.4593 vs LP 0.4338 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.85 | $2.1620 (4.804%, 151.5%/yr) | -0.330% | -10.4% | $45.00 (0.000%) | LP fees $2.2662 + funding $0.0521 − hedge fees $0.1563 (141 trades); short 0.4397 vs LP 0.3875 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0011 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0747 (0.166%, 5.2%/yr) | 0.166% | 5.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0622 (0.138%, 4.4%/yr) | 0.138% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.82% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0735 (0.163%, 5.2%/yr) | 0.163% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.00% realised 24h, HyperLend 3.82% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
