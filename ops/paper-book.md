# Paper book, junior strategies

Marked 2026-12-07T15:43:25Z, 15.95 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.45 | $2.0816 (4.609%, 105.5%/yr) | -8.221% | -188.1% | $45.00 (-0.363%) | in range -236040..-234020, 12 ranges, HYPE 59.97 |
| Nest ±20%, own rule | $42.91 | $1.4219 (3.160%, 72.3%/yr) | -4.637% | -106.1% | $44.83 (-0.369%) | in range -237970..-233900, 3 ranges, HYPE 59.97 |
| Project X 0.05% ±10%, own rule | $42.23 | $4.5975 (10.217%, 233.8%/yr) | -6.152% | -140.8% | $44.73 (-0.609%) | in range -236620..-234600, 11 ranges, HYPE 59.91 |
| Project X 0.05% ±20%, own rule | $43.74 | $2.3526 (5.228%, 119.6%/yr) | -2.801% | -64.1% | $44.73 (-0.609%) | in range -237910..-233850, 3 ranges, HYPE 59.91 |
| Project X 0.3% ±10%, own rule | $43.85 | $5.9367 (13.193%, 301.8%/yr) | -2.555% | -58.5% | $44.76 (-0.527%) | in range -236520..-234480, 9 ranges, HYPE 59.88 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.47 | $1.9563 (4.347%, 99.5%/yr) | -1.182% | -27.1% | $45.00 (0.000%) | LP fees $2.0033 + funding $0.0690 − hedge fees $0.1160 (149 trades); short 0.3194 vs LP 0.2860 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.42 | $4.8262 (10.725%, 245.4%/yr) | -1.290% | -29.5% | $45.00 (0.000%) | LP fees $5.0188 + funding $0.0804 − hedge fees $0.2729 (224 trades); short 0.3438 vs LP 0.3074 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0040 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1074 (0.239%, 5.5%/yr) | 0.239% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0889 (0.198%, 4.5%/yr) | 0.198% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.44% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1084 (0.241%, 5.5%/yr) | 0.241% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 5.03% realised 24h, HyperLend 7.44% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
