# Paper book, junior strategies

Marked 2026-12-04T18:53:08Z, 13.08 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.68 | $1.9032 (4.214%, 117.6%/yr) | -3.295% | -91.9% | $45.80 (1.416%) | in range -236260..-234240, 8 ranges, HYPE 62.12 |
| Nest ±20%, own rule | $43.25 | $1.1730 (2.607%, 72.7%/yr) | -3.884% | -108.4% | $45.64 (1.412%) | in range -237970..-233900, 3 ranges, HYPE 62.12 |
| Project X 0.05% ±10%, own rule | $43.53 | $3.2091 (7.131%, 198.9%/yr) | -3.269% | -91.2% | $45.62 (1.376%) | in range -235650..-233630, 8 ranges, HYPE 62.32 |
| Project X 0.05% ±20%, own rule | $43.71 | $1.6512 (3.669%, 102.4%/yr) | -2.859% | -79.7% | $45.62 (1.376%) | in range -237910..-233850, 3 ranges, HYPE 62.32 |
| Project X 0.3% ±10%, own rule | $43.32 | $3.9922 (8.872%, 247.5%/yr) | -3.724% | -103.9% | $45.66 (1.465%) | in range -235620..-233520, 8 ranges, HYPE 62.29 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.3449 (2.989%, 83.4%/yr) | -1.042% | -29.1% | $45.00 (0.000%) | LP fees $1.3820 + funding $0.0527 − hedge fees $0.0898 (113 trades); short 0.2236 vs LP 0.2226 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.36 | $3.1699 (7.044%, 196.5%/yr) | -1.413% | -39.4% | $45.00 (0.000%) | LP fees $3.3124 + funding $0.0624 − hedge fees $0.2050 (169 trades); short 0.4348 vs LP 0.4154 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0166 (0.037%, 1.0%/yr) | 0.037% | 1.0% | $45.00 (0.000%) | Hypercore reports 12.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0863 (0.192%, 5.4%/yr) | 0.192% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0696 (0.155%, 4.3%/yr) | 0.155% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.86% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0851 (0.189%, 5.3%/yr) | 0.189% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.85% realised 24h, HyperLend 3.86% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
