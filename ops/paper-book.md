# Paper book, junior strategies

Marked 2026-11-30T18:26:50Z, 9.07 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.71 | $1.2027 (2.663%, 107.2%/yr) | 1.206% | 48.6% | $46.84 (3.717%) | in range -235650..-233640, 4 ranges, HYPE 64.91 |
| Nest ±20%, own rule | $47.03 | $0.6439 (1.431%, 57.6%/yr) | 4.519% | 181.9% | $46.67 (3.716%) | in range -237550..-233480, 1 range, HYPE 64.91 |
| Project X 0.05% ±10%, own rule | $46.27 | $1.7544 (3.899%, 157.0%/yr) | 2.827% | 113.8% | $46.54 (3.429%) | in range -235680..-233660, 4 ranges, HYPE 64.81 |
| Project X 0.05% ±20%, own rule | $47.18 | $0.8737 (1.941%, 78.2%/yr) | 4.833% | 194.6% | $46.54 (3.429%) | in range -237510..-233440, 1 range, HYPE 64.81 |
| Project X 0.3% ±10%, own rule | $46.57 | $2.0602 (4.578%, 184.3%/yr) | 3.485% | 140.3% | $46.61 (3.579%) | in range -235620..-233580, 4 ranges, HYPE 64.85 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.84 | $0.7107 (1.579%, 63.6%/yr) | -0.355% | -14.3% | $45.00 (0.000%) | LP fees $0.7281 + funding $0.0333 − hedge fees $0.0506 (70 trades); short 0.2169 vs LP 0.2196 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.6234 (3.608%, 145.2%/yr) | -0.121% | -4.9% | $45.00 (0.000%) | LP fees $1.7022 + funding $0.0387 − hedge fees $0.1174 (108 trades); short 0.3222 vs LP 0.3047 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0010 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0453 (0.101%, 4.1%/yr) | 0.101% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0464 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0462 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.88% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
