# Paper book, junior strategies

Marked 2026-12-06T22:02:56Z, 15.22 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.48 | $2.0742 (4.593%, 110.2%/yr) | -5.943% | -142.6% | $46.05 (1.957%) | in range -236040..-234020, 12 ranges, HYPE 62.78 |
| Nest ±20%, own rule | $43.63 | $1.3968 (3.104%, 74.5%/yr) | -3.044% | -73.0% | $45.88 (1.954%) | in range -237970..-233900, 3 ranges, HYPE 62.78 |
| Project X 0.05% ±10%, own rule | $42.66 | $4.3761 (9.725%, 233.3%/yr) | -5.197% | -124.6% | $45.87 (1.940%) | in range -236620..-234600, 11 ranges, HYPE 63.00 |
| Project X 0.05% ±20%, own rule | $44.49 | $2.2634 (5.030%, 120.6%/yr) | -1.135% | -27.2% | $45.87 (1.940%) | in range -237910..-233850, 3 ranges, HYPE 63.00 |
| Project X 0.3% ±10%, own rule | $44.41 | $5.7274 (12.728%, 305.3%/yr) | -1.306% | -31.3% | $45.92 (2.034%) | in range -236520..-234480, 9 ranges, HYPE 62.98 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.8826 (4.184%, 100.4%/yr) | -1.091% | -26.2% | $45.00 (0.000%) | LP fees $1.9243 + funding $0.0681 − hedge fees $0.1098 (138 trades); short 0.2103 vs LP 0.2110 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.6564 (10.348%, 248.2%/yr) | -1.101% | -26.4% | $45.00 (0.000%) | LP fees $4.8345 + funding $0.0795 − hedge fees $0.2576 (209 trades); short 0.1511 vs LP 0.1574 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0053 (-0.012%, -0.3%/yr) | -0.012% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1029 (0.229%, 5.5%/yr) | 0.229% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0853 (0.190%, 4.5%/yr) | 0.190% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1037 (0.230%, 5.5%/yr) | 0.230% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.00% realised 24h, HyperLend 3.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
