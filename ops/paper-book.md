# Paper book, junior strategies

Marked 2026-12-06T05:30:35Z, 14.53 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.38 | $2.0569 (4.554%, 114.4%/yr) | -6.168% | -155.0% | $45.22 (0.124%) | in range -237250..-235240, 10 ranges, HYPE 60.56 |
| Nest ±20%, own rule | $43.04 | $1.3738 (3.053%, 76.7%/yr) | -4.359% | -109.5% | $45.05 (0.119%) | in range -237970..-233900, 3 ranges, HYPE 60.56 |
| Project X 0.05% ±10%, own rule | $42.01 | $4.2071 (9.349%, 234.9%/yr) | -6.640% | -166.8% | $44.95 (-0.103%) | in range -236620..-234600, 11 ranges, HYPE 60.52 |
| Project X 0.05% ±20%, own rule | $43.74 | $2.1617 (4.804%, 120.7%/yr) | -2.809% | -70.6% | $44.95 (-0.103%) | in range -237910..-233850, 3 ranges, HYPE 60.52 |
| Project X 0.3% ±10%, own rule | $43.61 | $5.5018 (12.226%, 307.2%/yr) | -3.080% | -77.4% | $45.00 (-0.008%) | in range -236520..-234480, 9 ranges, HYPE 60.51 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.7947 (3.988%, 100.2%/yr) | -1.015% | -25.5% | $45.00 (0.000%) | LP fees $1.8342 + funding $0.0649 − hedge fees $0.1043 (129 trades); short 0.2591 vs LP 0.2694 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.57 | $4.4682 (9.929%, 249.5%/yr) | -0.959% | -24.1% | $45.00 (0.000%) | LP fees $4.6359 + funding $0.0765 − hedge fees $0.2443 (195 trades); short 0.2458 vs LP 0.2732 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0066 (-0.015%, -0.4%/yr) | -0.015% | -0.4% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0986 (0.219%, 5.5%/yr) | 0.219% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0816 (0.181%, 4.6%/yr) | 0.181% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0994 (0.221%, 5.5%/yr) | 0.221% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 6.46% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
