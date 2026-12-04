# Paper book, junior strategies

Marked 2026-12-04T11:23:33Z, 12.77 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.72 | $1.9001 (4.207%, 120.2%/yr) | -3.192% | -91.2% | $45.94 (1.728%) | in range -236260..-234240, 8 ranges, HYPE 62.50 |
| Nest ±20%, own rule | $43.32 | $1.1489 (2.553%, 73.0%/yr) | -3.737% | -106.8% | $45.78 (1.725%) | in range -237970..-233900, 3 ranges, HYPE 62.50 |
| Project X 0.05% ±10%, own rule | $43.64 | $3.0579 (6.795%, 194.2%/yr) | -3.019% | -86.3% | $45.83 (1.848%) | in range -235650..-233630, 8 ranges, HYPE 62.89 |
| Project X 0.05% ±20%, own rule | $43.78 | $1.5775 (3.506%, 100.2%/yr) | -2.716% | -77.6% | $45.83 (1.848%) | in range -237910..-233850, 3 ranges, HYPE 62.89 |
| Project X 0.3% ±10%, own rule | $43.39 | $3.8281 (8.507%, 243.1%/yr) | -3.579% | -102.3% | $45.84 (1.864%) | in range -235620..-233520, 8 ranges, HYPE 62.78 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.2802 (2.845%, 81.3%/yr) | -1.122% | -32.1% | $45.00 (0.000%) | LP fees $1.3167 + funding $0.0515 − hedge fees $0.0880 (110 trades); short 0.2170 vs LP 0.2087 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.27 | $3.0329 (6.740%, 192.6%/yr) | -1.620% | -46.3% | $45.00 (0.000%) | LP fees $3.1743 + funding $0.0602 − hedge fees $0.2016 (165 trades); short 0.3981 vs LP 0.3933 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0168 (0.037%, 1.1%/yr) | 0.037% | 1.1% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0842 (0.187%, 5.3%/yr) | 0.187% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0681 (0.151%, 4.3%/yr) | 0.151% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.83% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0829 (0.184%, 5.3%/yr) | 0.184% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.68% realised 24h, HyperLend 3.83% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
