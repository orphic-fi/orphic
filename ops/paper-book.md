# Paper book, junior strategies

Marked 2026-11-30T22:03:04Z, 9.22 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.01 | $1.2450 (2.757%, 109.2%/yr) | 1.879% | 74.4% | $47.13 (4.347%) | in range -235650..-233640, 4 ranges, HYPE 65.67 |
| Nest ±20%, own rule | $47.24 | $0.6664 (1.481%, 58.6%/yr) | 4.974% | 197.0% | $46.96 (4.348%) | in range -237550..-233480, 1 range, HYPE 65.67 |
| Project X 0.05% ±10%, own rule | $46.65 | $1.7892 (3.976%, 157.5%/yr) | 3.665% | 145.1% | $46.94 (4.309%) | in range -235680..-233660, 4 ranges, HYPE 65.88 |
| Project X 0.05% ±20%, own rule | $47.46 | $0.8956 (1.990%, 78.8%/yr) | 5.459% | 216.2% | $46.94 (4.309%) | in range -237510..-233440, 1 range, HYPE 65.88 |
| Project X 0.3% ±10%, own rule | $46.93 | $2.1082 (4.685%, 185.5%/yr) | 4.291% | 169.9% | $46.95 (4.339%) | in range -235620..-233580, 4 ranges, HYPE 65.77 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.83 | $0.7282 (1.618%, 64.1%/yr) | -0.377% | -14.9% | $45.00 (0.000%) | LP fees $0.7464 + funding $0.0336 − hedge fees $0.0518 (72 trades); short 0.1994 vs LP 0.1967 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.6607 (3.690%, 146.1%/yr) | -0.113% | -4.5% | $45.00 (0.000%) | LP fees $1.7415 + funding $0.0391 − hedge fees $0.1200 (111 trades); short 0.2691 vs LP 0.2657 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0008 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0461 (0.102%, 4.1%/yr) | 0.102% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0471 (0.105%, 4.1%/yr) | 0.105% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 3.98% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0469 (0.104%, 4.1%/yr) | 0.104% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.84% realised 24h, HyperLend 3.98% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
