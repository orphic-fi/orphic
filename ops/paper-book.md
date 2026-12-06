# Paper book, junior strategies

Marked 2026-12-06T20:47:10Z, 15.16 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.35 | $2.0736 (4.591%, 110.5%/yr) | -6.241% | -150.2% | $45.89 (1.617%) | in range -236040..-234020, 12 ranges, HYPE 62.37 |
| Nest ±20%, own rule | $43.53 | $1.3950 (3.100%, 74.6%/yr) | -3.260% | -78.5% | $45.73 (1.614%) | in range -237970..-233900, 3 ranges, HYPE 62.37 |
| Project X 0.05% ±10%, own rule | $42.59 | $4.3669 (9.704%, 233.6%/yr) | -5.364% | -129.1% | $45.70 (1.552%) | in range -236620..-234600, 11 ranges, HYPE 62.53 |
| Project X 0.05% ±20%, own rule | $44.37 | $2.2555 (5.012%, 120.6%/yr) | -1.399% | -33.7% | $45.70 (1.552%) | in range -237910..-233850, 3 ranges, HYPE 62.53 |
| Project X 0.3% ±10%, own rule | $44.33 | $5.7142 (12.698%, 305.6%/yr) | -1.483% | -35.7% | $45.77 (1.722%) | in range -236520..-234480, 9 ranges, HYPE 62.60 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.8757 (4.168%, 100.3%/yr) | -1.089% | -26.2% | $45.00 (0.000%) | LP fees $1.9173 + funding $0.0677 − hedge fees $0.1093 (137 trades); short 0.2255 vs LP 0.2219 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.51 | $4.6453 (10.323%, 248.5%/yr) | -1.099% | -26.4% | $45.00 (0.000%) | LP fees $4.8229 + funding $0.0792 − hedge fees $0.2568 (208 trades); short 0.1777 vs LP 0.1748 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0043 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1025 (0.228%, 5.5%/yr) | 0.228% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0851 (0.189%, 4.6%/yr) | 0.189% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 3.75% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1033 (0.230%, 5.5%/yr) | 0.230% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.96% realised 24h, HyperLend 3.75% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
