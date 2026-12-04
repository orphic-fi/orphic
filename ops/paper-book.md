# Paper book, junior strategies

Marked 2026-12-04T10:37:31Z, 12.74 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.75 | $1.8999 (4.207%, 120.5%/yr) | -3.129% | -89.6% | $45.99 (1.836%) | in range -236260..-234240, 8 ranges, HYPE 62.63 |
| Nest ±20%, own rule | $43.35 | $1.1473 (2.550%, 73.0%/yr) | -3.673% | -105.2% | $45.82 (1.833%) | in range -237970..-233900, 3 ranges, HYPE 62.63 |
| Project X 0.05% ±10%, own rule | $43.70 | $3.0494 (6.777%, 194.1%/yr) | -2.885% | -82.7% | $45.89 (1.976%) | in range -235650..-233630, 8 ranges, HYPE 63.05 |
| Project X 0.05% ±20%, own rule | $43.81 | $1.5736 (3.497%, 100.2%/yr) | -2.645% | -75.8% | $45.89 (1.976%) | in range -237910..-233850, 3 ranges, HYPE 63.05 |
| Project X 0.3% ±10%, own rule | $43.57 | $3.8214 (8.492%, 243.3%/yr) | -3.179% | -91.1% | $45.99 (2.205%) | in range -235620..-233520, 8 ranges, HYPE 63.19 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.48 | $1.2769 (2.838%, 81.3%/yr) | -1.153% | -33.0% | $45.00 (0.000%) | LP fees $1.3132 + funding $0.0512 − hedge fees $0.0875 (109 trades); short 0.2345 vs LP 0.2050 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.24 | $3.0278 (6.729%, 192.8%/yr) | -1.697% | -48.6% | $45.00 (0.000%) | LP fees $3.1686 + funding $0.0596 − hedge fees $0.2004 (164 trades); short 0.4406 vs LP 0.3754 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0166 (0.037%, 1.1%/yr) | 0.037% | 1.1% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0840 (0.187%, 5.3%/yr) | 0.187% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0680 (0.151%, 4.3%/yr) | 0.151% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.84% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0827 (0.184%, 5.3%/yr) | 0.184% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.78% realised 24h, HyperLend 3.84% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
