# Paper book, junior strategies

Marked 2026-12-05T08:55:10Z, 13.67 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.65 | $1.9747 (4.372%, 116.7%/yr) | -5.574% | -148.8% | $44.69 (-1.053%) | in range -236650..-234640, 9 ranges, HYPE 59.13 |
| Nest ±20%, own rule | $42.50 | $1.2742 (2.831%, 75.6%/yr) | -5.550% | -148.2% | $44.52 (-1.061%) | in range -237970..-233900, 3 ranges, HYPE 59.13 |
| Project X 0.05% ±10%, own rule | $42.47 | $3.6936 (8.208%, 219.2%/yr) | -5.628% | -150.3% | $44.57 (-0.949%) | in range -236510..-234500, 9 ranges, HYPE 59.50 |
| Project X 0.05% ±20%, own rule | $43.14 | $1.8857 (4.190%, 111.9%/yr) | -4.131% | -110.3% | $44.57 (-0.949%) | in range -237910..-233850, 3 ranges, HYPE 59.50 |
| Project X 0.3% ±10%, own rule | $42.51 | $4.7606 (10.579%, 282.5%/yr) | -5.527% | -147.6% | $44.59 (-0.910%) | in range -236520..-234480, 9 ranges, HYPE 59.42 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.63 | $1.5540 (3.453%, 92.2%/yr) | -0.817% | -21.8% | $45.00 (0.000%) | LP fees $1.5897 + funding $0.0592 − hedge fees $0.0948 (119 trades); short 0.2973 vs LP 0.2929 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.57 | $3.8309 (8.513%, 227.3%/yr) | -0.945% | -25.2% | $45.00 (0.000%) | LP fees $3.9835 + funding $0.0700 − hedge fees $0.2226 (182 trades); short 0.3023 vs LP 0.3219 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0184 (-0.041%, -1.1%/yr) | -0.041% | -1.1% | $45.00 (0.000%) | Hypercore reports 8.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0919 (0.204%, 5.5%/yr) | 0.204% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0729 (0.162%, 4.3%/yr) | 0.162% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 9.63% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0907 (0.201%, 5.4%/yr) | 0.201% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 6.80% realised 24h, HyperLend 9.63% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
