# Paper book, junior strategies

Marked 2026-12-06T23:04:31Z, 15.26 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.20 | $2.0746 (4.593%, 109.9%/yr) | -6.559% | -156.9% | $45.73 (1.254%) | in range -236040..-234020, 12 ranges, HYPE 61.93 |
| Nest ±20%, own rule | $43.43 | $1.3981 (3.107%, 74.3%/yr) | -3.491% | -83.5% | $45.56 (1.250%) | in range -237970..-233900, 3 ranges, HYPE 61.93 |
| Project X 0.05% ±10%, own rule | $42.54 | $4.3849 (9.744%, 233.1%/yr) | -5.457% | -130.5% | $45.56 (1.249%) | in range -236620..-234600, 11 ranges, HYPE 62.16 |
| Project X 0.05% ±20%, own rule | $44.29 | $2.2620 (5.027%, 120.2%/yr) | -1.587% | -38.0% | $45.56 (1.249%) | in range -237910..-233850, 3 ranges, HYPE 62.16 |
| Project X 0.3% ±10%, own rule | $44.24 | $5.7283 (12.730%, 304.5%/yr) | -1.694% | -40.5% | $45.57 (1.271%) | in range -236520..-234480, 9 ranges, HYPE 62.06 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8808 (4.180%, 100.0%/yr) | -1.108% | -26.5% | $45.00 (0.000%) | LP fees $1.9230 + funding $0.0682 − hedge fees $0.1104 (139 trades); short 0.2335 vs LP 0.2306 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.49 | $4.6559 (10.347%, 247.5%/yr) | -1.136% | -27.2% | $45.00 (0.000%) | LP fees $4.8353 + funding $0.0796 − hedge fees $0.2590 (210 trades); short 0.2004 vs LP 0.2004 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0049 (-0.011%, -0.3%/yr) | -0.011% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1031 (0.229%, 5.5%/yr) | 0.229% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0855 (0.190%, 4.5%/yr) | 0.190% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1039 (0.231%, 5.5%/yr) | 0.231% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.00% realised 24h, HyperLend 3.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
