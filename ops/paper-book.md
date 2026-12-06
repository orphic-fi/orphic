# Paper book, junior strategies

Marked 2026-12-06T21:47:30Z, 15.21 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.46 | $2.0740 (4.592%, 110.2%/yr) | -5.998% | -144.0% | $46.02 (1.893%) | in range -236040..-234020, 12 ranges, HYPE 62.70 |
| Nest ±20%, own rule | $43.61 | $1.3964 (3.103%, 74.5%/yr) | -3.084% | -74.0% | $45.85 (1.890%) | in range -237970..-233900, 3 ranges, HYPE 62.70 |
| Project X 0.05% ±10%, own rule | $42.65 | $4.3739 (9.720%, 233.3%/yr) | -5.214% | -125.2% | $45.86 (1.903%) | in range -236620..-234600, 11 ranges, HYPE 62.96 |
| Project X 0.05% ±20%, own rule | $44.48 | $2.2620 (5.027%, 120.7%/yr) | -1.161% | -27.9% | $45.86 (1.903%) | in range -237910..-233850, 3 ranges, HYPE 62.96 |
| Project X 0.3% ±10%, own rule | $44.38 | $5.7207 (12.713%, 305.2%/yr) | -1.387% | -33.3% | $45.85 (1.890%) | in range -236520..-234480, 9 ranges, HYPE 62.81 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.8816 (4.181%, 100.4%/yr) | -1.090% | -26.2% | $45.00 (0.000%) | LP fees $1.9231 + funding $0.0679 − hedge fees $0.1093 (137 trades); short 0.2255 vs LP 0.2121 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.51 | $4.6512 (10.336%, 248.1%/yr) | -1.094% | -26.3% | $45.00 (0.000%) | LP fees $4.8286 + funding $0.0793 − hedge fees $0.2568 (208 trades); short 0.1777 vs LP 0.1654 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0053 (-0.012%, -0.3%/yr) | -0.012% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1028 (0.228%, 5.5%/yr) | 0.228% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0853 (0.190%, 4.5%/yr) | 0.190% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1036 (0.230%, 5.5%/yr) | 0.230% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.96% realised 24h, HyperLend 3.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
