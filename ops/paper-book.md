# Paper book, junior strategies

Marked 2026-12-07T18:16:04Z, 16.06 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $40.86 | $2.0830 (4.612%, 104.8%/yr) | -9.539% | -216.8% | $44.55 (-1.361%) | in range -236040..-234020, 12 ranges, HYPE 58.76 |
| Nest ±20%, own rule | $42.53 | $1.4263 (3.170%, 72.0%/yr) | -5.486% | -124.7% | $44.38 (-1.369%) | in range -237970..-233900, 3 ranges, HYPE 58.76 |
| Project X 0.05% ±10%, own rule | $41.83 | $4.6221 (10.271%, 233.5%/yr) | -7.049% | -160.2% | $44.25 (-1.672%) | in range -236620..-234600, 11 ranges, HYPE 58.62 |
| Project X 0.05% ±20%, own rule | $43.32 | $2.3559 (5.235%, 119.0%/yr) | -3.744% | -85.1% | $44.25 (-1.672%) | in range -237910..-233850, 3 ranges, HYPE 58.62 |
| Project X 0.3% ±10%, own rule | $43.37 | $5.9482 (13.218%, 300.4%/yr) | -3.612% | -82.1% | $44.28 (-1.610%) | in range -236520..-234480, 9 ranges, HYPE 58.57 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.46 | $1.9582 (4.352%, 98.9%/yr) | -1.207% | -27.4% | $45.00 (0.000%) | LP fees $2.0062 + funding $0.0697 − hedge fees $0.1177 (151 trades); short 0.3327 vs LP 0.3187 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.40 | $4.8346 (10.744%, 244.2%/yr) | -1.334% | -30.3% | $45.00 (0.000%) | LP fees $5.0289 + funding $0.0811 − hedge fees $0.2754 (226 trades); short 0.3915 vs LP 0.3739 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0046 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1081 (0.240%, 5.5%/yr) | 0.240% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0899 (0.200%, 4.5%/yr) | 0.200% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.05% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1094 (0.243%, 5.5%/yr) | 0.243% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 4.99% realised 24h, HyperLend 7.05% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
