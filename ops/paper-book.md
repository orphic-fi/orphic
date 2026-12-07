# Paper book, junior strategies

Marked 2026-12-07T17:29:48Z, 16.03 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.59 | $2.0824 (4.611%, 105.0%/yr) | -10.136% | -230.8% | $44.37 (-1.760%) | in range -236040..-234020, 12 ranges, HYPE 58.28 |
| Nest ±20%, own rule | $42.36 | $1.4246 (3.166%, 72.1%/yr) | -5.859% | -133.4% | $44.20 (-1.769%) | in range -237970..-233900, 3 ranges, HYPE 58.28 |
| Project X 0.05% ±10%, own rule | $41.60 | $4.6107 (10.246%, 233.3%/yr) | -7.555% | -172.1% | $44.04 (-2.135%) | in range -236620..-234600, 11 ranges, HYPE 58.06 |
| Project X 0.05% ±20%, own rule | $43.10 | $2.3463 (5.214%, 118.7%/yr) | -4.213% | -96.0% | $44.04 (-2.135%) | in range -237910..-233850, 3 ranges, HYPE 58.06 |
| Project X 0.3% ±10%, own rule | $43.20 | $5.9307 (13.179%, 300.1%/yr) | -3.991% | -90.9% | $44.14 (-1.912%) | in range -236520..-234480, 9 ranges, HYPE 58.21 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.46 | $1.9495 (4.332%, 98.7%/yr) | -1.207% | -27.5% | $45.00 (0.000%) | LP fees $1.9977 + funding $0.0695 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3332 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.39 | $4.8189 (10.709%, 243.9%/yr) | -1.351% | -30.8% | $45.00 (0.000%) | LP fees $5.0135 + funding $0.0809 − hedge fees $0.2754 (226 trades); short 0.3915 vs LP 0.3926 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0002 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1079 (0.240%, 5.5%/yr) | 0.240% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0895 (0.199%, 4.5%/yr) | 0.199% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.37% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1090 (0.242%, 5.5%/yr) | 0.242% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 5.03% realised 24h, HyperLend 7.37% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
