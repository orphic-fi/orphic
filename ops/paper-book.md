# Paper book, junior strategies

Marked 2026-11-30T18:54:57Z, 9.09 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.65 | $1.2149 (2.690%, 108.1%/yr) | 1.079% | 43.3% | $46.77 (3.559%) | in range -235650..-233640, 4 ranges, HYPE 64.72 |
| Nest ±20%, own rule | $46.99 | $0.6504 (1.445%, 58.1%/yr) | 4.427% | 177.8% | $46.60 (3.559%) | in range -237550..-233480, 1 range, HYPE 64.72 |
| Project X 0.05% ±10%, own rule | $46.26 | $1.7586 (3.908%, 157.0%/yr) | 2.806% | 112.7% | $46.53 (3.396%) | in range -235680..-233660, 4 ranges, HYPE 64.77 |
| Project X 0.05% ±20%, own rule | $47.17 | $0.8756 (1.946%, 78.2%/yr) | 4.815% | 193.4% | $46.53 (3.396%) | in range -237510..-233440, 1 range, HYPE 64.77 |
| Project X 0.3% ±10%, own rule | $46.52 | $2.0675 (4.595%, 184.6%/yr) | 3.376% | 135.6% | $46.55 (3.454%) | in range -235620..-233580, 4 ranges, HYPE 64.70 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.84 | $0.7123 (1.583%, 63.6%/yr) | -0.351% | -14.1% | $45.00 (0.000%) | LP fees $0.7296 + funding $0.0333 − hedge fees $0.0506 (70 trades); short 0.2169 vs LP 0.2205 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.6294 (3.621%, 145.5%/yr) | -0.101% | -4.1% | $45.00 (0.000%) | LP fees $1.7082 + funding $0.0387 − hedge fees $0.1174 (108 trades); short 0.3222 vs LP 0.3114 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0009 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0454 (0.101%, 4.1%/yr) | 0.101% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0464 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0462 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.88% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
