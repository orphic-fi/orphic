# Paper book, junior strategies

Marked 2026-12-01T01:25:11Z, 9.36 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.66 | $1.4077 (3.117%, 121.6%/yr) | 3.321% | 129.5% | $47.77 (5.772%) | in range -235650..-233640, 4 ranges, HYPE 67.39 |
| Nest ±20%, own rule | $47.68 | $0.7531 (1.674%, 65.3%/yr) | 5.960% | 232.5% | $47.60 (5.775%) | in range -237550..-233480, 1 range, HYPE 67.39 |
| Project X 0.05% ±10%, own rule | $47.02 | $1.8299 (4.066%, 158.6%/yr) | 4.500% | 175.5% | $47.42 (5.373%) | in range -235680..-233660, 4 ranges, HYPE 67.17 |
| Project X 0.05% ±20%, own rule | $47.76 | $0.9215 (2.048%, 79.9%/yr) | 6.127% | 239.0% | $47.42 (5.373%) | in range -237510..-233440, 1 range, HYPE 67.17 |
| Project X 0.3% ±10%, own rule | $47.42 | $2.1595 (4.799%, 187.2%/yr) | 5.370% | 209.5% | $47.53 (5.629%) | in range -235620..-233580, 4 ranges, HYPE 67.33 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.81 | $0.7486 (1.664%, 64.9%/yr) | -0.416% | -16.2% | $45.00 (0.000%) | LP fees $0.7679 + funding $0.0342 − hedge fees $0.0534 (75 trades); short 0.1623 vs LP 0.1698 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.93 | $1.7003 (3.778%, 147.4%/yr) | -0.162% | -6.3% | $45.00 (0.000%) | LP fees $1.7835 + funding $0.0399 − hedge fees $0.1231 (114 trades); short 0.1978 vs LP 0.2010 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0004 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0467 (0.104%, 4.0%/yr) | 0.104% | 4.0% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0478 (0.106%, 4.1%/yr) | 0.106% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.24% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0476 (0.106%, 4.1%/yr) | 0.106% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.81% realised 24h, HyperLend 4.24% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
