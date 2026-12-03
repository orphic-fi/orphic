# Paper book, junior strategies

Marked 2026-12-03T07:18:41Z, 11.60 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.07 | $1.8304 (4.053%, 127.5%/yr) | -4.646% | -146.2% | $45.42 (0.567%) | in range -235820..-233800, 7 ranges, HYPE 61.09 |
| Nest ±20%, own rule | $43.82 | $0.9883 (2.196%, 69.1%/yr) | -2.616% | -82.3% | $45.25 (0.562%) | in range -235920..-231850, 2 ranges, HYPE 61.09 |
| Project X 0.05% ±10%, own rule | $44.01 | $2.3101 (5.134%, 161.5%/yr) | -2.195% | -69.1% | $45.28 (0.626%) | in range -235770..-233760, 6 ranges, HYPE 61.41 |
| Project X 0.05% ±20%, own rule | $44.02 | $1.1793 (2.621%, 82.4%/yr) | -2.187% | -68.8% | $45.28 (0.626%) | in range -235870..-231810, 2 ranges, HYPE 61.41 |
| Project X 0.3% ±10%, own rule | $44.42 | $2.7774 (6.172%, 194.2%/yr) | -1.299% | -40.9% | $45.39 (0.857%) | in range -235740..-233640, 6 ranges, HYPE 61.56 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.72 | $0.9494 (2.110%, 66.4%/yr) | -0.623% | -19.6% | $45.00 (0.000%) | LP fees $0.9716 + funding $0.0453 − hedge fees $0.0676 (91 trades); short 0.4593 vs LP 0.4560 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.87 | $2.1704 (4.823%, 151.7%/yr) | -0.286% | -9.0% | $45.00 (0.000%) | LP fees $2.2752 + funding $0.0525 − hedge fees $0.1573 (142 trades); short 0.4027 vs LP 0.4226 HYPE; lowest margin 28% of short (maintenance 5.0%); 6 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0002 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0752 (0.167%, 5.3%/yr) | 0.167% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0623 (0.139%, 4.4%/yr) | 0.139% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 3.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0739 (0.164%, 5.2%/yr) | 0.164% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.04% realised 24h, HyperLend 3.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
