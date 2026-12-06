# Paper book, junior strategies

Marked 2026-12-06T20:31:47Z, 15.15 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.31 | $2.0735 (4.591%, 110.6%/yr) | -6.326% | -152.4% | $45.85 (1.525%) | in range -236040..-234020, 12 ranges, HYPE 62.25 |
| Nest ±20%, own rule | $43.51 | $1.3945 (3.099%, 74.6%/yr) | -3.321% | -80.0% | $45.68 (1.521%) | in range -237970..-233900, 3 ranges, HYPE 62.25 |
| Project X 0.05% ±10%, own rule | $42.58 | $4.3646 (9.699%, 233.6%/yr) | -5.375% | -129.5% | $45.69 (1.538%) | in range -236620..-234600, 11 ranges, HYPE 62.51 |
| Project X 0.05% ±20%, own rule | $44.36 | $2.2543 (5.010%, 120.7%/yr) | -1.411% | -34.0% | $45.69 (1.538%) | in range -237910..-233850, 3 ranges, HYPE 62.51 |
| Project X 0.3% ±10%, own rule | $44.28 | $5.7086 (12.686%, 305.6%/yr) | -1.600% | -38.5% | $45.68 (1.520%) | in range -236520..-234480, 9 ranges, HYPE 62.36 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.8746 (4.166%, 100.3%/yr) | -1.091% | -26.3% | $45.00 (0.000%) | LP fees $1.9162 + funding $0.0677 − hedge fees $0.1093 (137 trades); short 0.2255 vs LP 0.2223 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.6404 (10.312%, 248.4%/yr) | -1.105% | -26.6% | $45.00 (0.000%) | LP fees $4.8180 + funding $0.0792 − hedge fees $0.2568 (208 trades); short 0.1777 vs LP 0.1861 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0044 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1025 (0.228%, 5.5%/yr) | 0.228% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0851 (0.189%, 4.6%/yr) | 0.189% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 3.75% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1033 (0.230%, 5.5%/yr) | 0.230% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.00% realised 24h, HyperLend 3.75% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
