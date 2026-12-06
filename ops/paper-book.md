# Paper book, junior strategies

Marked 2026-12-06T21:32:07Z, 15.20 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.43 | $2.0739 (4.592%, 110.3%/yr) | -6.046% | -145.2% | $45.99 (1.839%) | in range -236040..-234020, 12 ranges, HYPE 62.63 |
| Nest ±20%, own rule | $43.60 | $1.3959 (3.102%, 74.5%/yr) | -3.119% | -74.9% | $45.83 (1.836%) | in range -237970..-233900, 3 ranges, HYPE 62.63 |
| Project X 0.05% ±10%, own rule | $42.64 | $4.3724 (9.717%, 233.4%/yr) | -5.249% | -126.1% | $45.82 (1.814%) | in range -236620..-234600, 11 ranges, HYPE 62.85 |
| Project X 0.05% ±20%, own rule | $44.45 | $2.2605 (5.023%, 120.7%/yr) | -1.220% | -29.3% | $45.82 (1.814%) | in range -237910..-233850, 3 ranges, HYPE 62.85 |
| Project X 0.3% ±10%, own rule | $44.35 | $5.7180 (12.707%, 305.2%/yr) | -1.440% | -34.6% | $45.81 (1.791%) | in range -236520..-234480, 9 ranges, HYPE 62.69 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.8803 (4.178%, 100.4%/yr) | -1.089% | -26.1% | $45.00 (0.000%) | LP fees $1.9217 + funding $0.0679 − hedge fees $0.1093 (137 trades); short 0.2255 vs LP 0.2146 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.51 | $4.6488 (10.331%, 248.1%/yr) | -1.094% | -26.3% | $45.00 (0.000%) | LP fees $4.8263 + funding $0.0793 − hedge fees $0.2568 (208 trades); short 0.1777 vs LP 0.1709 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0054 (-0.012%, -0.3%/yr) | -0.012% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1027 (0.228%, 5.5%/yr) | 0.228% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0852 (0.189%, 4.6%/yr) | 0.189% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 3.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1036 (0.230%, 5.5%/yr) | 0.230% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.00% realised 24h, HyperLend 3.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
