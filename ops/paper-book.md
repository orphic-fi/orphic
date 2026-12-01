# Paper book, junior strategies

Marked 2026-12-01T14:05:02Z, 9.88 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.55 | $1.5489 (3.429%, 126.6%/yr) | 5.280% | 195.0% | $49.19 (8.920%) | in range -234850..-232840, 5 ranges, HYPE 71.20 |
| Nest ±20%, own rule | $48.31 | $0.8282 (1.840%, 68.0%/yr) | 7.356% | 271.6% | $49.02 (8.928%) | in range -235920..-231850, 2 ranges, HYPE 71.20 |
| Project X 0.05% ±10%, own rule | $48.02 | $1.9576 (4.350%, 160.6%/yr) | 6.709% | 247.7% | $48.94 (8.761%) | in range -234910..-232900, 5 ranges, HYPE 71.28 |
| Project X 0.05% ±20%, own rule | $48.41 | $1.0079 (2.240%, 82.7%/yr) | 7.572% | 279.6% | $48.94 (8.761%) | in range -235870..-231810, 2 ranges, HYPE 71.28 |
| Project X 0.3% ±10%, own rule | $48.38 | $2.3317 (5.182%, 191.3%/yr) | 7.506% | 277.1% | $49.00 (8.890%) | in range -234840..-232800, 5 ranges, HYPE 71.28 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8136 (1.808%, 66.8%/yr) | -0.550% | -20.3% | $45.00 (0.000%) | LP fees $0.8397 + funding $0.0357 − hedge fees $0.0618 (84 trades); short 0.2610 vs LP 0.2640 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.86 | $1.8297 (4.066%, 150.1%/yr) | -0.308% | -11.4% | $45.00 (0.000%) | LP fees $1.9222 + funding $0.0418 − hedge fees $0.1343 (123 trades); short 0.2988 vs LP 0.2336 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0001 (0.000%, 0.0%/yr) | 0.000% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0512 (0.114%, 4.2%/yr) | 0.114% | 4.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0509 (0.113%, 4.2%/yr) | 0.113% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.80% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0507 (0.113%, 4.2%/yr) | 0.113% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 5.44% realised 24h, HyperLend 5.80% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
