# Paper book, junior strategies

Marked 2026-12-04T06:52:42Z, 12.58 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.58 | $1.8976 (4.202%, 121.9%/yr) | -3.515% | -102.0% | $45.79 (1.392%) | in range -236260..-234240, 8 ranges, HYPE 62.09 |
| Nest ±20%, own rule | $43.20 | $1.1293 (2.510%, 72.8%/yr) | -3.997% | -115.9% | $45.62 (1.388%) | in range -237970..-233900, 3 ranges, HYPE 62.09 |
| Project X 0.05% ±10%, own rule | $43.38 | $2.9403 (6.534%, 189.5%/yr) | -3.591% | -104.2% | $45.72 (1.593%) | in range -235650..-233630, 8 ranges, HYPE 62.58 |
| Project X 0.05% ±20%, own rule | $43.65 | $1.5194 (3.376%, 97.9%/yr) | -3.008% | -87.3% | $45.72 (1.593%) | in range -237910..-233850, 3 ranges, HYPE 62.58 |
| Project X 0.3% ±10%, own rule | $43.20 | $3.6598 (8.133%, 235.9%/yr) | -3.998% | -116.0% | $45.82 (1.827%) | in range -235620..-233520, 8 ranges, HYPE 62.73 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.2295 (2.732%, 79.2%/yr) | -1.028% | -29.8% | $45.00 (0.000%) | LP fees $1.2652 + funding $0.0494 − hedge fees $0.0851 (107 trades); short 0.2212 vs LP 0.2154 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.33 | $2.8940 (6.431%, 186.5%/yr) | -1.494% | -43.3% | $45.00 (0.000%) | LP fees $3.0326 + funding $0.0562 − hedge fees $0.1948 (161 trades); short 0.4293 vs LP 0.3941 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0135 (0.030%, 0.9%/yr) | 0.030% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0828 (0.184%, 5.3%/yr) | 0.184% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0672 (0.149%, 4.3%/yr) | 0.149% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0816 (0.181%, 5.3%/yr) | 0.181% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.43% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
