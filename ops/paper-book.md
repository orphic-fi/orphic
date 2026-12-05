# Paper book, junior strategies

Marked 2026-12-05T17:18:46Z, 14.02 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.84 | $2.0501 (4.539%, 118.2%/yr) | -7.371% | -191.9% | $44.00 (-2.568%) | in range -237250..-235240, 10 ranges, HYPE 57.30 |
| Nest ±20%, own rule | $41.92 | $1.3356 (2.968%, 77.3%/yr) | -6.851% | -178.4% | $43.84 (-2.578%) | in range -237970..-233900, 3 ranges, HYPE 57.30 |
| Project X 0.05% ±10%, own rule | $41.11 | $4.0001 (8.889%, 231.4%/yr) | -8.650% | -225.2% | $43.82 (-2.613%) | in range -237380..-235360, 10 ranges, HYPE 57.48 |
| Project X 0.05% ±20%, own rule | $42.58 | $2.0363 (4.525%, 117.8%/yr) | -5.387% | -140.2% | $43.82 (-2.613%) | in range -237910..-233850, 3 ranges, HYPE 57.48 |
| Project X 0.3% ±10%, own rule | $42.15 | $5.2126 (11.584%, 301.6%/yr) | -6.342% | -165.1% | $43.86 (-2.531%) | in range -236520..-234480, 9 ranges, HYPE 57.46 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.63 | $1.6855 (3.745%, 97.5%/yr) | -0.820% | -21.3% | $45.00 (0.000%) | LP fees $1.7231 + funding $0.0614 − hedge fees $0.0990 (123 trades); short 0.3569 vs LP 0.3462 HYPE; lowest margin 30% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.65 | $4.2200 (9.378%, 244.2%/yr) | -0.782% | -20.4% | $45.00 (0.000%) | LP fees $4.3814 + funding $0.0727 − hedge fees $0.2341 (189 trades); short 0.4127 vs LP 0.4266 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0089 (-0.020%, -0.5%/yr) | -0.020% | -0.5% | $45.00 (0.000%) | Hypercore reports 9.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0953 (0.212%, 5.5%/yr) | 0.212% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0767 (0.170%, 4.4%/yr) | 0.170% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 8.04% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0945 (0.210%, 5.5%/yr) | 0.210% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.58% realised 24h, HyperLend 8.04% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
