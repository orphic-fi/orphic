# Paper book, junior strategies

Marked 2026-12-06T12:07:23Z, 14.80 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.43 | $2.0578 (4.556%, 112.3%/yr) | -6.060% | -149.4% | $45.64 (1.047%) | OUT -237250..-235240, 10 ranges, HYPE 61.67 |
| Nest ±20%, own rule | $43.35 | $1.3818 (3.071%, 75.7%/yr) | -3.668% | -90.4% | $45.47 (1.043%) | in range -237970..-233900, 3 ranges, HYPE 61.67 |
| Project X 0.05% ±10%, own rule | $42.36 | $4.2722 (9.494%, 234.1%/yr) | -5.868% | -144.7% | $45.41 (0.922%) | in range -236620..-234600, 11 ranges, HYPE 61.77 |
| Project X 0.05% ±20%, own rule | $44.12 | $2.2029 (4.895%, 120.7%/yr) | -1.945% | -48.0% | $45.41 (0.922%) | in range -237910..-233850, 3 ranges, HYPE 61.77 |
| Project X 0.3% ±10%, own rule | $44.03 | $5.5905 (12.423%, 306.3%/yr) | -2.145% | -52.9% | $45.46 (1.030%) | in range -236520..-234480, 9 ranges, HYPE 61.77 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.8290 (4.064%, 100.2%/yr) | -1.144% | -28.2% | $45.00 (0.000%) | LP fees $1.8707 + funding $0.0663 − hedge fees $0.1080 (134 trades); short 0.2402 vs LP 0.2396 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $4.5407 (10.090%, 248.8%/yr) | -1.176% | -29.0% | $45.00 (0.000%) | LP fees $4.7140 + funding $0.0780 − hedge fees $0.2513 (200 trades); short 0.2076 vs LP 0.2133 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0056 (-0.012%, -0.3%/yr) | -0.012% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1003 (0.223%, 5.5%/yr) | 0.223% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0830 (0.185%, 4.5%/yr) | 0.185% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 5.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1011 (0.225%, 5.5%/yr) | 0.225% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.71% realised 24h, HyperLend 5.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
