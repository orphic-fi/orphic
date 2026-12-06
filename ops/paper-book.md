# Paper book, junior strategies

Marked 2026-12-06T02:43:24Z, 14.41 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.37 | $2.0565 (4.553%, 115.3%/yr) | -6.189% | -156.8% | $45.18 (0.045%) | in range -237250..-235240, 10 ranges, HYPE 60.46 |
| Nest ±20%, own rule | $43.00 | $1.3661 (3.036%, 76.9%/yr) | -4.437% | -112.4% | $45.02 (0.039%) | in range -237970..-233900, 3 ranges, HYPE 60.46 |
| Project X 0.05% ±10%, own rule | $41.96 | $4.1509 (9.224%, 233.6%/yr) | -6.762% | -171.3% | $44.96 (-0.098%) | in range -236620..-234600, 11 ranges, HYPE 60.53 |
| Project X 0.05% ±20%, own rule | $43.71 | $2.1336 (4.741%, 120.1%/yr) | -2.868% | -72.6% | $44.96 (-0.098%) | in range -237910..-233850, 3 ranges, HYPE 60.53 |
| Project X 0.3% ±10%, own rule | $43.54 | $5.4525 (12.117%, 306.9%/yr) | -3.236% | -81.9% | $44.97 (-0.065%) | in range -236520..-234480, 9 ranges, HYPE 60.44 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.52 | $1.7709 (3.935%, 99.7%/yr) | -1.071% | -27.1% | $45.00 (0.000%) | LP fees $1.8093 + funding $0.0645 − hedge fees $0.1029 (127 trades); short 0.3114 vs LP 0.2691 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.55 | $4.4272 (9.838%, 249.2%/yr) | -1.006% | -25.5% | $45.00 (0.000%) | LP fees $4.5925 + funding $0.0761 − hedge fees $0.2414 (193 trades); short 0.3491 vs LP 0.2762 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0071 (-0.016%, -0.4%/yr) | -0.016% | -0.4% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0979 (0.217%, 5.5%/yr) | 0.217% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0805 (0.179%, 4.5%/yr) | 0.179% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.31% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0983 (0.218%, 5.5%/yr) | 0.218% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 6.80% realised 24h, HyperLend 7.31% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
