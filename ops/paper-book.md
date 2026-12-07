# Paper book, junior strategies

Marked 2026-12-07T10:23:31Z, 15.73 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.07 | $2.0790 (4.603%, 106.8%/yr) | -6.850% | -158.9% | $45.57 (0.888%) | in range -236040..-234020, 12 ranges, HYPE 61.48 |
| Nest ±20%, own rule | $43.33 | $1.4130 (3.140%, 72.9%/yr) | -3.709% | -86.1% | $45.40 (0.883%) | in range -237970..-233900, 3 ranges, HYPE 61.48 |
| Project X 0.05% ±10%, own rule | $42.56 | $4.5134 (10.030%, 232.7%/yr) | -5.420% | -125.8% | $45.34 (0.758%) | in range -236620..-234600, 11 ranges, HYPE 61.57 |
| Project X 0.05% ±20%, own rule | $44.19 | $2.3221 (5.160%, 119.7%/yr) | -1.798% | -41.7% | $45.34 (0.758%) | in range -237910..-233850, 3 ranges, HYPE 61.57 |
| Project X 0.3% ±10%, own rule | $44.26 | $5.8666 (13.037%, 302.5%/yr) | -1.634% | -37.9% | $45.39 (0.868%) | in range -236520..-234480, 9 ranges, HYPE 61.57 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.9316 (4.292%, 99.6%/yr) | -1.100% | -25.5% | $45.00 (0.000%) | LP fees $1.9763 + funding $0.0693 − hedge fees $0.1139 (146 trades); short 0.2418 vs LP 0.2452 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $4.7692 (10.598%, 245.9%/yr) | -1.186% | -27.5% | $45.00 (0.000%) | LP fees $4.9570 + funding $0.0805 − hedge fees $0.2683 (220 trades); short 0.2151 vs LP 0.2246 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0039 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1061 (0.236%, 5.5%/yr) | 0.236% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0877 (0.195%, 4.5%/yr) | 0.195% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1069 (0.238%, 5.5%/yr) | 0.238% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.03% realised 24h, HyperLend 3.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
