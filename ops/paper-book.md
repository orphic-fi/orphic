# Paper book, junior strategies

Marked 2026-12-03T09:03:24Z, 11.68 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.99 | $1.8808 (4.164%, 130.2%/yr) | -4.820% | -150.7% | $45.32 (0.348%) | in range -235820..-233800, 7 ranges, HYPE 60.83 |
| Nest ±20%, own rule | $43.69 | $1.0147 (2.255%, 70.5%/yr) | -2.908% | -90.9% | $45.15 (0.343%) | in range -235920..-231850, 2 ranges, HYPE 60.83 |
| Project X 0.05% ±10%, own rule | $43.96 | $2.3399 (5.200%, 162.6%/yr) | -2.307% | -72.1% | $45.22 (0.496%) | in range -235770..-233760, 6 ranges, HYPE 61.25 |
| Project X 0.05% ±20%, own rule | $43.94 | $1.1939 (2.653%, 82.9%/yr) | -2.363% | -73.9% | $45.22 (0.496%) | in range -235870..-231810, 2 ranges, HYPE 61.25 |
| Project X 0.3% ±10%, own rule | $44.32 | $2.8070 (6.238%, 195.0%/yr) | -1.506% | -47.1% | $45.30 (0.661%) | in range -235740..-233640, 6 ranges, HYPE 61.32 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.73 | $0.9613 (2.136%, 66.8%/yr) | -0.596% | -18.6% | $45.00 (0.000%) | LP fees $0.9829 + funding $0.0460 − hedge fees $0.0676 (91 trades); short 0.4593 vs LP 0.4596 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.89 | $2.1945 (4.877%, 152.5%/yr) | -0.244% | -7.6% | $45.00 (0.000%) | LP fees $2.2996 + funding $0.0531 − hedge fees $0.1582 (143 trades); short 0.4335 vs LP 0.4336 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0007 (0.002%, 0.0%/yr) | 0.002% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0762 (0.169%, 5.3%/yr) | 0.169% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0627 (0.139%, 4.4%/yr) | 0.139% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.83% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0749 (0.166%, 5.2%/yr) | 0.166% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.07% realised 24h, HyperLend 3.83% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
