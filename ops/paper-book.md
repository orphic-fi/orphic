# Paper book, junior strategies

Marked 2026-11-30T18:39:36Z, 9.08 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.55 | $1.2090 (2.677%, 107.7%/yr) | 0.847% | 34.1% | $46.67 (3.343%) | in range -235650..-233640, 4 ranges, HYPE 64.45 |
| Nest ±20%, own rule | $46.92 | $0.6472 (1.438%, 57.8%/yr) | 4.270% | 171.7% | $46.50 (3.342%) | in range -237550..-233480, 1 range, HYPE 64.45 |
| Project X 0.05% ±10%, own rule | $46.13 | $1.7545 (3.899%, 156.8%/yr) | 2.513% | 101.1% | $46.40 (3.104%) | in range -235680..-233660, 4 ranges, HYPE 64.41 |
| Project X 0.05% ±20%, own rule | $47.07 | $0.8720 (1.938%, 77.9%/yr) | 4.600% | 185.0% | $46.40 (3.104%) | in range -237510..-233440, 1 range, HYPE 64.41 |
| Project X 0.3% ±10%, own rule | $46.39 | $2.0621 (4.582%, 184.3%/yr) | 3.087% | 124.2% | $46.43 (3.184%) | in range -235620..-233580, 4 ranges, HYPE 64.37 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.84 | $0.7093 (1.576%, 63.4%/yr) | -0.359% | -14.4% | $45.00 (0.000%) | LP fees $0.7267 + funding $0.0333 − hedge fees $0.0506 (70 trades); short 0.2169 vs LP 0.2283 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.6250 (3.611%, 145.2%/yr) | -0.105% | -4.2% | $45.00 (0.000%) | LP fees $1.7038 + funding $0.0387 − hedge fees $0.1174 (108 trades); short 0.3222 vs LP 0.3255 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0009 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0454 (0.101%, 4.1%/yr) | 0.101% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0464 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0462 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.88% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
