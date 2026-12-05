# Paper book, junior strategies

Marked 2026-12-05T18:20:17Z, 14.06 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.22 | $2.0516 (4.543%, 117.9%/yr) | -6.520% | -169.2% | $44.76 (-0.898%) | in range -237250..-235240, 10 ranges, HYPE 59.32 |
| Nest ±20%, own rule | $42.63 | $1.3429 (2.984%, 77.5%/yr) | -5.261% | -136.6% | $44.59 (-0.905%) | in range -237970..-233900, 3 ranges, HYPE 59.32 |
| Project X 0.05% ±10%, own rule | $41.41 | $4.0335 (8.963%, 232.7%/yr) | -7.984% | -207.2% | $44.61 (-0.861%) | in range -237380..-235360, 10 ranges, HYPE 59.60 |
| Project X 0.05% ±20%, own rule | $43.36 | $2.0681 (4.596%, 119.3%/yr) | -3.649% | -94.7% | $44.61 (-0.861%) | in range -237910..-233850, 3 ranges, HYPE 59.60 |
| Project X 0.3% ±10%, own rule | $43.13 | $5.2883 (11.752%, 305.0%/yr) | -4.157% | -107.9% | $44.68 (-0.703%) | in range -236520..-234480, 9 ranges, HYPE 59.67 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.7124 (3.805%, 98.8%/yr) | -1.044% | -27.1% | $45.00 (0.000%) | LP fees $1.7513 + funding $0.0622 − hedge fees $0.1011 (124 trades); short 0.2804 vs LP 0.2916 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.53 | $4.2842 (9.520%, 247.1%/yr) | -1.041% | -27.0% | $45.00 (0.000%) | LP fees $4.4480 + funding $0.0737 − hedge fees $0.2375 (190 trades); short 0.2871 vs LP 0.3133 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0092 (-0.021%, -0.5%/yr) | -0.021% | -0.5% | $45.00 (0.000%) | Hypercore reports 9.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0957 (0.213%, 5.5%/yr) | 0.213% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0771 (0.171%, 4.4%/yr) | 0.171% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 7.97% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0949 (0.211%, 5.5%/yr) | 0.211% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.72% realised 24h, HyperLend 7.97% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
