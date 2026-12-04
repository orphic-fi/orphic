# Paper book, junior strategies

Marked 2026-12-04T06:37:23Z, 12.57 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.66 | $1.8975 (4.201%, 122.0%/yr) | -3.335% | -96.8% | $45.91 (1.655%) | in range -236260..-234240, 8 ranges, HYPE 62.41 |
| Nest ±20%, own rule | $43.28 | $1.1286 (2.508%, 72.8%/yr) | -3.828% | -111.1% | $45.74 (1.652%) | in range -237970..-233900, 3 ranges, HYPE 62.41 |
| Project X 0.05% ±10%, own rule | $43.55 | $2.9368 (6.526%, 189.4%/yr) | -3.226% | -93.6% | $45.85 (1.900%) | in range -235650..-233630, 8 ranges, HYPE 62.95 |
| Project X 0.05% ±20%, own rule | $43.73 | $1.5181 (3.374%, 97.9%/yr) | -2.816% | -81.7% | $45.85 (1.900%) | in range -237910..-233850, 3 ranges, HYPE 62.95 |
| Project X 0.3% ±10%, own rule | $43.24 | $3.6512 (8.114%, 235.5%/yr) | -3.915% | -113.6% | $45.86 (1.910%) | in range -235620..-233520, 8 ranges, HYPE 62.83 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.2284 (2.730%, 79.2%/yr) | -1.040% | -30.2% | $45.00 (0.000%) | LP fees $1.2640 + funding $0.0494 − hedge fees $0.0851 (107 trades); short 0.2212 vs LP 0.2068 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.32 | $2.8867 (6.415%, 186.2%/yr) | -1.520% | -44.1% | $45.00 (0.000%) | LP fees $3.0253 + funding $0.0562 − hedge fees $0.1948 (161 trades); short 0.4293 vs LP 0.3897 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0133 (0.030%, 0.9%/yr) | 0.030% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0827 (0.184%, 5.3%/yr) | 0.184% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0671 (0.149%, 4.3%/yr) | 0.149% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0815 (0.181%, 5.3%/yr) | 0.181% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.49% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
