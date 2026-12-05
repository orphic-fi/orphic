# Paper book, junior strategies

Marked 2026-12-05T13:30:45Z, 13.86 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.57 | $2.0463 (4.531%, 119.3%/yr) | -7.956% | -209.5% | $43.69 (-3.260%) | in range -237250..-235240, 10 ranges, HYPE 56.46 |
| Nest ±20%, own rule | $41.57 | $1.3175 (2.928%, 77.1%/yr) | -7.621% | -200.7% | $43.53 (-3.271%) | in range -237970..-233900, 3 ranges, HYPE 56.46 |
| Project X 0.05% ±10%, own rule | $40.81 | $3.8844 (8.632%, 227.3%/yr) | -9.313% | -245.2% | $43.51 (-3.317%) | in range -237380..-235360, 10 ranges, HYPE 56.62 |
| Project X 0.05% ±20%, own rule | $42.17 | $1.9738 (4.386%, 115.5%/yr) | -6.279% | -165.3% | $43.51 (-3.317%) | in range -237910..-233850, 3 ranges, HYPE 56.62 |
| Project X 0.3% ±10%, own rule | $41.53 | $5.0631 (11.251%, 296.3%/yr) | -7.710% | -203.0% | $43.52 (-3.297%) | in range -236520..-234480, 9 ranges, HYPE 56.53 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.60 | $1.6304 (3.623%, 95.4%/yr) | -0.880% | -23.2% | $45.00 (0.000%) | LP fees $1.6677 + funding $0.0603 − hedge fees $0.0977 (122 trades); short 0.4101 vs LP 0.3687 HYPE; lowest margin 31% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.64 | $4.0922 (9.094%, 239.5%/yr) | -0.807% | -21.2% | $45.00 (0.000%) | LP fees $4.2497 + funding $0.0713 − hedge fees $0.2289 (186 trades); short 0.5468 vs LP 0.4751 HYPE; lowest margin 26% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0116 (-0.026%, -0.7%/yr) | -0.026% | -0.7% | $45.00 (0.000%) | Hypercore reports 8.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0938 (0.208%, 5.5%/yr) | 0.208% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0751 (0.167%, 4.4%/yr) | 0.167% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 9.14% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0929 (0.206%, 5.4%/yr) | 0.206% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.34% realised 24h, HyperLend 9.14% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
