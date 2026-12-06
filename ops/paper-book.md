# Paper book, junior strategies

Marked 2026-12-06T12:22:44Z, 14.81 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.44 | $2.0578 (4.556%, 112.3%/yr) | -6.042% | -148.9% | $45.72 (1.235%) | OUT -237250..-235240, 10 ranges, HYPE 61.90 |
| Nest ±20%, own rule | $43.41 | $1.3820 (3.071%, 75.7%/yr) | -3.540% | -87.2% | $45.55 (1.231%) | in range -237970..-233900, 3 ranges, HYPE 61.90 |
| Project X 0.05% ±10%, own rule | $42.40 | $4.2739 (9.498%, 234.0%/yr) | -5.771% | -142.2% | $45.50 (1.107%) | in range -236620..-234600, 11 ranges, HYPE 61.99 |
| Project X 0.05% ±20%, own rule | $44.19 | $2.2053 (4.901%, 120.7%/yr) | -1.810% | -44.6% | $45.50 (1.107%) | in range -237910..-233850, 3 ranges, HYPE 61.99 |
| Project X 0.3% ±10%, own rule | $44.06 | $5.5927 (12.428%, 306.2%/yr) | -2.090% | -51.5% | $45.50 (1.112%) | in range -236520..-234480, 9 ranges, HYPE 61.87 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.8311 (4.069%, 100.3%/yr) | -1.144% | -28.2% | $45.00 (0.000%) | LP fees $1.8728 + funding $0.0663 − hedge fees $0.1080 (134 trades); short 0.2402 vs LP 0.2343 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $4.5426 (10.095%, 248.7%/yr) | -1.173% | -28.9% | $45.00 (0.000%) | LP fees $4.7159 + funding $0.0780 − hedge fees $0.2513 (200 trades); short 0.2076 vs LP 0.2086 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0054 (-0.012%, -0.3%/yr) | -0.012% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1004 (0.223%, 5.5%/yr) | 0.223% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0831 (0.185%, 4.6%/yr) | 0.185% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 5.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1012 (0.225%, 5.5%/yr) | 0.225% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.68% realised 24h, HyperLend 5.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
