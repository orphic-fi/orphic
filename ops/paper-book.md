# Paper book, junior strategies

Marked 2026-12-06T11:52:03Z, 14.79 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.43 | $2.0578 (4.556%, 112.4%/yr) | -6.047% | -149.2% | $45.70 (1.183%) | OUT -237250..-235240, 10 ranges, HYPE 61.84 |
| Nest ±20%, own rule | $43.39 | $1.3817 (3.070%, 75.8%/yr) | -3.575% | -88.2% | $45.53 (1.179%) | in range -237970..-233900, 3 ranges, HYPE 61.84 |
| Project X 0.05% ±10%, own rule | $42.38 | $4.2711 (9.491%, 234.2%/yr) | -5.829% | -143.8% | $45.45 (1.002%) | in range -236620..-234600, 11 ranges, HYPE 61.86 |
| Project X 0.05% ±20%, own rule | $44.15 | $2.2030 (4.896%, 120.8%/yr) | -1.888% | -46.6% | $45.45 (1.002%) | in range -237910..-233850, 3 ranges, HYPE 61.86 |
| Project X 0.3% ±10%, own rule | $44.09 | $5.5909 (12.424%, 306.6%/yr) | -2.032% | -50.1% | $45.55 (1.216%) | in range -236520..-234480, 9 ranges, HYPE 61.99 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.8293 (4.065%, 100.3%/yr) | -1.141% | -28.2% | $45.00 (0.000%) | LP fees $1.8708 + funding $0.0661 − hedge fees $0.1076 (133 trades); short 0.2263 vs LP 0.2373 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $4.5414 (10.092%, 249.0%/yr) | -1.175% | -29.0% | $45.00 (0.000%) | LP fees $4.7144 + funding $0.0778 − hedge fees $0.2508 (199 trades); short 0.1887 vs LP 0.2026 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0057 (-0.013%, -0.3%/yr) | -0.013% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1003 (0.223%, 5.5%/yr) | 0.223% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0829 (0.184%, 4.5%/yr) | 0.184% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 5.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1011 (0.225%, 5.5%/yr) | 0.225% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.74% realised 24h, HyperLend 5.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
