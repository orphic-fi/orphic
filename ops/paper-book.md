# Paper book, junior strategies

Marked 2026-12-07T13:41:26Z, 15.87 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.91 | $2.0799 (4.605%, 105.9%/yr) | -9.415% | -216.6% | $44.60 (-1.241%) | in range -236040..-234020, 12 ranges, HYPE 58.91 |
| Nest ±20%, own rule | $42.57 | $1.4161 (3.147%, 72.4%/yr) | -5.400% | -124.2% | $44.44 (-1.249%) | in range -237970..-233900, 3 ranges, HYPE 58.91 |
| Project X 0.05% ±10%, own rule | $41.84 | $4.5514 (10.114%, 232.6%/yr) | -7.016% | -161.4% | $44.34 (-1.478%) | in range -236620..-234600, 11 ranges, HYPE 58.86 |
| Project X 0.05% ±20%, own rule | $43.36 | $2.3222 (5.160%, 118.7%/yr) | -3.638% | -83.7% | $44.34 (-1.478%) | in range -237910..-233850, 3 ranges, HYPE 58.86 |
| Project X 0.3% ±10%, own rule | $43.45 | $5.8664 (13.037%, 299.9%/yr) | -3.446% | -79.3% | $44.42 (-1.285%) | in range -236520..-234480, 9 ranges, HYPE 58.96 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.48 | $1.9294 (4.288%, 98.6%/yr) | -1.165% | -26.8% | $45.00 (0.000%) | LP fees $1.9763 + funding $0.0686 − hedge fees $0.1155 (148 trades); short 0.3006 vs LP 0.3124 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.39 | $4.7651 (10.589%, 243.6%/yr) | -1.348% | -31.0% | $45.00 (0.000%) | LP fees $4.9569 + funding $0.0798 − hedge fees $0.2716 (222 trades); short 0.3384 vs LP 0.3531 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0032 (-0.007%, -0.2%/yr) | -0.007% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1069 (0.238%, 5.5%/yr) | 0.238% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0883 (0.196%, 4.5%/yr) | 0.196% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1078 (0.239%, 5.5%/yr) | 0.239% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.03% realised 24h, HyperLend 3.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
