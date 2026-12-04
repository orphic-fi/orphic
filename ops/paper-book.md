# Paper book, junior strategies

Marked 2026-12-04T10:09:29Z, 12.72 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.35 | $1.8994 (4.206%, 120.7%/yr) | -4.018% | -115.3% | $45.47 (0.670%) | in range -236260..-234240, 8 ranges, HYPE 61.22 |
| Nest ±20%, own rule | $42.99 | $1.1432 (2.540%, 72.9%/yr) | -4.464% | -128.1% | $45.30 (0.665%) | in range -237970..-233900, 3 ranges, HYPE 61.22 |
| Project X 0.05% ±10%, own rule | $42.95 | $3.0291 (6.731%, 193.1%/yr) | -4.547% | -130.5% | $45.32 (0.720%) | in range -235650..-233630, 8 ranges, HYPE 61.52 |
| Project X 0.05% ±20%, own rule | $43.42 | $1.5618 (3.471%, 99.6%/yr) | -3.514% | -100.8% | $45.32 (0.720%) | in range -237910..-233850, 3 ranges, HYPE 61.52 |
| Project X 0.3% ±10%, own rule | $42.77 | $3.7888 (8.420%, 241.6%/yr) | -4.957% | -142.2% | $45.40 (0.891%) | in range -235620..-233520, 8 ranges, HYPE 61.60 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.2664 (2.814%, 80.7%/yr) | -1.129% | -32.4% | $45.00 (0.000%) | LP fees $1.3027 + funding $0.0512 − hedge fees $0.0875 (109 trades); short 0.2345 vs LP 0.2408 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.26 | $3.0004 (6.668%, 191.3%/yr) | -1.636% | -46.9% | $45.00 (0.000%) | LP fees $3.1412 + funding $0.0596 − hedge fees $0.2004 (164 trades); short 0.4406 vs LP 0.4448 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0161 (0.036%, 1.0%/yr) | 0.036% | 1.0% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0839 (0.186%, 5.3%/yr) | 0.186% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0679 (0.151%, 4.3%/yr) | 0.151% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.92% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0826 (0.184%, 5.3%/yr) | 0.184% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.85% realised 24h, HyperLend 3.92% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
