# Paper book, junior strategies

Marked 2026-12-05T03:39:34Z, 13.45 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.67 | $1.9503 (4.318%, 117.2%/yr) | -5.526% | -150.0% | $44.75 (-0.911%) | in range -236650..-234640, 9 ranges, HYPE 59.30 |
| Nest ±20%, own rule | $42.54 | $1.2603 (2.801%, 76.0%/yr) | -5.457% | -148.1% | $44.59 (-0.919%) | in range -237970..-233900, 3 ranges, HYPE 59.30 |
| Project X 0.05% ±10%, own rule | $42.41 | $3.6128 (8.028%, 217.9%/yr) | -5.756% | -156.2% | $44.60 (-0.896%) | in range -236510..-234500, 9 ranges, HYPE 59.56 |
| Project X 0.05% ±20%, own rule | $43.12 | $1.8462 (4.103%, 111.3%/yr) | -4.172% | -113.2% | $44.60 (-0.896%) | in range -237910..-233850, 3 ranges, HYPE 59.56 |
| Project X 0.3% ±10%, own rule | $42.45 | $4.6597 (10.355%, 281.0%/yr) | -5.672% | -153.9% | $44.63 (-0.827%) | in range -236520..-234480, 9 ranges, HYPE 59.52 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.59 | $1.5176 (3.373%, 91.5%/yr) | -0.917% | -24.9% | $45.00 (0.000%) | LP fees $1.5547 + funding $0.0569 − hedge fees $0.0940 (118 trades); short 0.3285 vs LP 0.2909 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $3.7436 (8.319%, 225.8%/yr) | -1.110% | -30.1% | $45.00 (0.000%) | LP fees $3.8946 + funding $0.0674 − hedge fees $0.2184 (177 trades); short 0.3925 vs LP 0.3161 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0205 (-0.045%, -1.2%/yr) | -0.045% | -1.2% | $45.00 (0.000%) | Hypercore reports 8.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0898 (0.200%, 5.4%/yr) | 0.200% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0715 (0.159%, 4.3%/yr) | 0.159% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.43% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0886 (0.197%, 5.3%/yr) | 0.197% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.63% realised 24h, HyperLend 4.43% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
