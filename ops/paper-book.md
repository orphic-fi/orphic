# Paper book, junior strategies

Marked 2026-12-03T13:34:19Z, 11.86 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.27 | $1.8871 (4.178%, 128.6%/yr) | -6.415% | -197.4% | $44.61 (-1.227%) | in range -236260..-234240, 8 ranges, HYPE 58.92 |
| Nest ±20%, own rule | $42.21 | $1.0482 (2.329%, 71.7%/yr) | -6.206% | -190.9% | $44.44 (-1.235%) | in range -237970..-233900, 3 ranges, HYPE 58.92 |
| Project X 0.05% ±10%, own rule | $43.04 | $2.5552 (5.678%, 174.7%/yr) | -4.352% | -133.9% | $44.61 (-0.859%) | in range -236630..-234620, 7 ranges, HYPE 59.61 |
| Project X 0.05% ±20%, own rule | $42.59 | $1.2956 (2.879%, 88.6%/yr) | -5.364% | -165.0% | $44.61 (-0.859%) | in range -237910..-233850, 3 ranges, HYPE 59.61 |
| Project X 0.3% ±10%, own rule | $42.99 | $3.1108 (6.913%, 212.7%/yr) | -4.461% | -137.3% | $44.63 (-0.823%) | in range -236820..-234780, 7 ranges, HYPE 59.52 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.70 | $1.0431 (2.318%, 71.3%/yr) | -0.660% | -20.3% | $45.00 (0.000%) | LP fees $1.0669 + funding $0.0496 − hedge fees $0.0734 (94 trades); short 0.3392 vs LP 0.2858 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.54 | $2.4514 (5.448%, 167.6%/yr) | -1.023% | -31.5% | $45.00 (0.000%) | LP fees $2.5643 + funding $0.0551 − hedge fees $0.1680 (148 trades); short 0.3483 vs LP 0.2376 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0073 (0.016%, 0.5%/yr) | 0.016% | 0.5% | $45.00 (0.000%) | Hypercore reports 11.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0779 (0.173%, 5.3%/yr) | 0.173% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0635 (0.141%, 4.3%/yr) | 0.141% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.82% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0766 (0.170%, 5.2%/yr) | 0.170% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.60% realised 24h, HyperLend 3.82% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
