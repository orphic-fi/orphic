# Paper book, junior strategies

Marked 2026-12-07T14:43:04Z, 15.91 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.88 | $2.0805 (4.606%, 105.7%/yr) | -9.489% | -217.7% | $44.58 (-1.299%) | in range -236040..-234020, 12 ranges, HYPE 58.84 |
| Nest ±20%, own rule | $42.55 | $1.4180 (3.151%, 72.3%/yr) | -5.448% | -125.0% | $44.41 (-1.307%) | in range -237970..-233900, 3 ranges, HYPE 58.84 |
| Project X 0.05% ±10%, own rule | $41.83 | $4.5649 (10.144%, 232.7%/yr) | -7.040% | -161.5% | $44.31 (-1.533%) | in range -236620..-234600, 11 ranges, HYPE 58.79 |
| Project X 0.05% ±20%, own rule | $43.35 | $2.3284 (5.174%, 118.7%/yr) | -3.675% | -84.3% | $44.31 (-1.533%) | in range -237910..-233850, 3 ranges, HYPE 58.79 |
| Project X 0.3% ±10%, own rule | $43.34 | $5.8818 (13.071%, 299.8%/yr) | -3.683% | -84.5% | $44.31 (-1.540%) | in range -236520..-234480, 9 ranges, HYPE 58.66 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.48 | $1.9347 (4.299%, 98.6%/yr) | -1.162% | -26.7% | $45.00 (0.000%) | LP fees $1.9819 + funding $0.0688 − hedge fees $0.1160 (149 trades); short 0.3194 vs LP 0.3142 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.41 | $4.7782 (10.618%, 243.6%/yr) | -1.322% | -30.3% | $45.00 (0.000%) | LP fees $4.9704 + funding $0.0801 − hedge fees $0.2723 (223 trades); short 0.3653 vs LP 0.3690 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0026 (-0.006%, -0.1%/yr) | -0.006% | -0.1% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1072 (0.238%, 5.5%/yr) | 0.238% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0886 (0.197%, 4.5%/yr) | 0.197% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.44% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1080 (0.240%, 5.5%/yr) | 0.240% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 5.03% realised 24h, HyperLend 7.44% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
