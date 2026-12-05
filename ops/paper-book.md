# Paper book, junior strategies

Marked 2026-12-05T18:49:51Z, 14.08 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.16 | $2.0520 (4.543%, 117.8%/yr) | -6.641% | -172.1% | $44.60 (-1.257%) | in range -237250..-235240, 10 ranges, HYPE 58.89 |
| Nest ±20%, own rule | $42.49 | $1.3449 (2.989%, 77.5%/yr) | -5.573% | -144.5% | $44.43 (-1.265%) | in range -237970..-233900, 3 ranges, HYPE 58.89 |
| Project X 0.05% ±10%, own rule | $41.38 | $4.0433 (8.985%, 232.9%/yr) | -8.051% | -208.7% | $44.42 (-1.281%) | in range -237380..-235360, 10 ranges, HYPE 59.09 |
| Project X 0.05% ±20%, own rule | $43.19 | $2.0698 (4.600%, 119.2%/yr) | -4.018% | -104.2% | $44.42 (-1.281%) | in range -237910..-233850, 3 ranges, HYPE 59.09 |
| Project X 0.3% ±10%, own rule | $42.90 | $5.3019 (11.782%, 305.4%/yr) | -4.675% | -121.2% | $44.43 (-1.261%) | in range -236520..-234480, 9 ranges, HYPE 58.99 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.7139 (3.809%, 98.7%/yr) | -1.054% | -27.3% | $45.00 (0.000%) | LP fees $1.7528 + funding $0.0622 − hedge fees $0.1011 (124 trades); short 0.2804 vs LP 0.3045 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.52 | $4.2961 (9.547%, 247.4%/yr) | -1.066% | -27.6% | $45.00 (0.000%) | LP fees $4.4600 + funding $0.0737 − hedge fees $0.2375 (190 trades); short 0.2871 vs LP 0.3475 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0094 (-0.021%, -0.5%/yr) | -0.021% | -0.5% | $45.00 (0.000%) | Hypercore reports 9.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0958 (0.213%, 5.5%/yr) | 0.213% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0773 (0.172%, 4.5%/yr) | 0.172% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.90% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0951 (0.211%, 5.5%/yr) | 0.211% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.75% realised 24h, HyperLend 7.90% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
