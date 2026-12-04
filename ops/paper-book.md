# Paper book, junior strategies

Marked 2026-12-04T02:52:32Z, 12.42 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.81 | $1.8963 (4.199%, 123.4%/yr) | -3.006% | -88.4% | $46.18 (2.258%) | in range -236260..-234240, 8 ranges, HYPE 63.14 |
| Nest ±20%, own rule | $43.43 | $1.1190 (2.487%, 73.1%/yr) | -3.482% | -102.3% | $46.01 (2.255%) | in range -237970..-233900, 3 ranges, HYPE 63.14 |
| Project X 0.05% ±10%, own rule | $43.79 | $2.8931 (6.429%, 189.0%/yr) | -2.682% | -78.8% | $46.11 (2.462%) | in range -235650..-233630, 8 ranges, HYPE 63.63 |
| Project X 0.05% ±20%, own rule | $43.86 | $1.4974 (3.328%, 97.8%/yr) | -2.525% | -74.2% | $46.11 (2.462%) | in range -237910..-233850, 3 ranges, HYPE 63.63 |
| Project X 0.3% ±10%, own rule | $43.60 | $3.5999 (8.000%, 235.1%/yr) | -3.113% | -91.5% | $46.21 (2.691%) | in range -235620..-233520, 8 ranges, HYPE 63.78 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.2110 (2.691%, 79.1%/yr) | -1.050% | -30.9% | $45.00 (0.000%) | LP fees $1.2457 + funding $0.0488 − hedge fees $0.0835 (104 trades); short 0.1671 vs LP 0.1910 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.34 | $2.8460 (6.325%, 185.9%/yr) | -1.476% | -43.4% | $45.00 (0.000%) | LP fees $2.9822 + funding $0.0551 − hedge fees $0.1913 (158 trades); short 0.3034 vs LP 0.3489 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0142 (0.031%, 0.9%/yr) | 0.031% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0814 (0.181%, 5.3%/yr) | 0.181% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0664 (0.147%, 4.3%/yr) | 0.147% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.94% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0801 (0.178%, 5.2%/yr) | 0.178% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 7.31% realised 24h, HyperLend 3.94% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
