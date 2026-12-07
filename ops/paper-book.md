# Paper book, junior strategies

Marked 2026-12-07T14:27:39Z, 15.90 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.79 | $2.0803 (4.606%, 105.7%/yr) | -9.687% | -222.4% | $44.52 (-1.434%) | in range -236040..-234020, 12 ranges, HYPE 58.67 |
| Nest ±20%, own rule | $42.49 | $1.4173 (3.150%, 72.3%/yr) | -5.573% | -127.9% | $44.35 (-1.443%) | in range -237970..-233900, 3 ranges, HYPE 58.67 |
| Project X 0.05% ±10%, own rule | $41.76 | $4.5585 (10.130%, 232.5%/yr) | -7.198% | -165.2% | $44.24 (-1.680%) | in range -236620..-234600, 11 ranges, HYPE 58.61 |
| Project X 0.05% ±20%, own rule | $43.28 | $2.3241 (5.165%, 118.6%/yr) | -3.823% | -87.8% | $44.24 (-1.680%) | in range -237910..-233850, 3 ranges, HYPE 58.61 |
| Project X 0.3% ±10%, own rule | $43.28 | $5.8734 (13.052%, 299.6%/yr) | -3.816% | -87.6% | $44.26 (-1.645%) | in range -236520..-234480, 9 ranges, HYPE 58.53 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.48 | $1.9308 (4.291%, 98.5%/yr) | -1.166% | -26.8% | $45.00 (0.000%) | LP fees $1.9780 + funding $0.0688 − hedge fees $0.1160 (149 trades); short 0.3194 vs LP 0.3187 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.40 | $4.7708 (10.602%, 243.4%/yr) | -1.336% | -30.7% | $45.00 (0.000%) | LP fees $4.9631 + funding $0.0801 − hedge fees $0.2723 (223 trades); short 0.3653 vs LP 0.3755 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0029 (-0.006%, -0.1%/yr) | -0.006% | -0.1% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1071 (0.238%, 5.5%/yr) | 0.238% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0885 (0.197%, 4.5%/yr) | 0.197% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.59% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1079 (0.240%, 5.5%/yr) | 0.240% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 7.59% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
