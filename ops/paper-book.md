# Paper book, junior strategies

Marked 2026-12-07T19:00:54Z, 16.09 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.63 | $2.0832 (4.612%, 104.6%/yr) | -10.044% | -227.8% | $44.39 (-1.706%) | in range -236040..-234020, 12 ranges, HYPE 58.34 |
| Nest ±20%, own rule | $42.39 | $1.4271 (3.171%, 71.9%/yr) | -5.803% | -131.6% | $44.23 (-1.715%) | in range -237970..-233900, 3 ranges, HYPE 58.34 |
| Project X 0.05% ±10%, own rule | $41.69 | $4.6296 (10.288%, 233.4%/yr) | -7.349% | -166.7% | $44.11 (-1.981%) | in range -236620..-234600, 11 ranges, HYPE 58.24 |
| Project X 0.05% ±20%, own rule | $43.18 | $2.3570 (5.238%, 118.8%/yr) | -4.039% | -91.6% | $44.11 (-1.981%) | in range -237910..-233850, 3 ranges, HYPE 58.24 |
| Project X 0.3% ±10%, own rule | $43.32 | $5.9611 (13.247%, 300.5%/yr) | -3.736% | -84.8% | $44.21 (-1.748%) | in range -236520..-234480, 9 ranges, HYPE 58.40 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.46 | $1.9595 (4.354%, 98.8%/yr) | -1.189% | -27.0% | $45.00 (0.000%) | LP fees $2.0072 + funding $0.0699 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3285 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.42 | $4.8462 (10.769%, 244.3%/yr) | -1.298% | -29.4% | $45.00 (0.000%) | LP fees $5.0402 + funding $0.0814 − hedge fees $0.2754 (226 trades); short 0.3915 vs LP 0.3825 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0043 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1083 (0.241%, 5.5%/yr) | 0.241% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0901 (0.200%, 4.5%/yr) | 0.200% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.07% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1095 (0.243%, 5.5%/yr) | 0.243% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 5.03% realised 24h, HyperLend 7.07% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
