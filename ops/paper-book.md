# Paper book, junior strategies

Marked 2026-12-07T04:39:57Z, 15.49 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.07 | $2.0770 (4.599%, 108.3%/yr) | -6.858% | -161.6% | $45.58 (0.911%) | in range -236040..-234020, 12 ranges, HYPE 61.51 |
| Nest ±20%, own rule | $43.33 | $1.4062 (3.125%, 73.6%/yr) | -3.708% | -87.4% | $45.41 (0.906%) | in range -237970..-233900, 3 ranges, HYPE 61.51 |
| Project X 0.05% ±10%, own rule | $42.51 | $4.4456 (9.879%, 232.8%/yr) | -5.532% | -130.3% | $45.37 (0.829%) | in range -236620..-234600, 11 ranges, HYPE 61.65 |
| Project X 0.05% ±20%, own rule | $44.18 | $2.2888 (5.086%, 119.8%/yr) | -1.821% | -42.9% | $45.37 (0.829%) | in range -237910..-233850, 3 ranges, HYPE 61.65 |
| Project X 0.3% ±10%, own rule | $44.23 | $5.8039 (12.898%, 303.9%/yr) | -1.702% | -40.1% | $45.44 (0.979%) | in range -236520..-234480, 9 ranges, HYPE 61.70 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.9041 (4.231%, 99.7%/yr) | -1.090% | -25.7% | $45.00 (0.000%) | LP fees $1.9468 + funding $0.0691 − hedge fees $0.1118 (142 trades); short 0.2425 vs LP 0.2429 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.7194 (10.488%, 247.1%/yr) | -1.114% | -26.3% | $45.00 (0.000%) | LP fees $4.9019 + funding $0.0804 − hedge fees $0.2629 (214 trades); short 0.2208 vs LP 0.2177 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0036 (-0.008%, -0.2%/yr) | -0.008% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1045 (0.232%, 5.5%/yr) | 0.232% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0866 (0.192%, 4.5%/yr) | 0.192% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1054 (0.234%, 5.5%/yr) | 0.234% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.03% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
