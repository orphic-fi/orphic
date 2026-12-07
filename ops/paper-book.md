# Paper book, junior strategies

Marked 2026-12-07T08:13:01Z, 15.64 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.32 | $2.0785 (4.602%, 107.4%/yr) | -6.306% | -147.2% | $45.82 (1.461%) | in range -236040..-234020, 12 ranges, HYPE 62.18 |
| Nest ±20%, own rule | $43.50 | $1.4113 (3.136%, 73.2%/yr) | -3.325% | -77.6% | $45.66 (1.458%) | in range -237970..-233900, 3 ranges, HYPE 62.18 |
| Project X 0.05% ±10%, own rule | $42.70 | $4.4997 (9.999%, 233.4%/yr) | -5.122% | -119.5% | $45.64 (1.426%) | in range -236620..-234600, 11 ranges, HYPE 62.38 |
| Project X 0.05% ±20%, own rule | $44.40 | $2.3209 (5.157%, 120.4%/yr) | -1.337% | -31.2% | $45.64 (1.426%) | in range -237910..-233850, 3 ranges, HYPE 62.38 |
| Project X 0.3% ±10%, own rule | $44.42 | $5.8612 (13.025%, 304.0%/yr) | -1.288% | -30.1% | $45.66 (1.470%) | in range -236520..-234480, 9 ranges, HYPE 62.30 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.9312 (4.292%, 100.2%/yr) | -1.085% | -25.3% | $45.00 (0.000%) | LP fees $1.9752 + funding $0.0690 − hedge fees $0.1130 (144 trades); short 0.2306 vs LP 0.2260 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $4.7657 (10.590%, 247.2%/yr) | -1.172% | -27.4% | $45.00 (0.000%) | LP fees $4.9523 + funding $0.0803 − hedge fees $0.2668 (218 trades); short 0.1921 vs LP 0.1901 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0037 (-0.008%, -0.2%/yr) | -0.008% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1055 (0.234%, 5.5%/yr) | 0.234% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0873 (0.194%, 4.5%/yr) | 0.194% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1063 (0.236%, 5.5%/yr) | 0.236% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.99% realised 24h, HyperLend 3.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
