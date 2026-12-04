# Paper book, junior strategies

Marked 2026-12-04T12:09:34Z, 12.80 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.75 | $1.9004 (4.208%, 119.9%/yr) | -3.141% | -89.5% | $45.97 (1.789%) | in range -236260..-234240, 8 ranges, HYPE 62.57 |
| Nest ±20%, own rule | $43.34 | $1.1511 (2.558%, 72.9%/yr) | -3.694% | -105.3% | $45.80 (1.786%) | in range -237970..-233900, 3 ranges, HYPE 62.57 |
| Project X 0.05% ±10%, own rule | $43.68 | $3.0670 (6.815%, 194.3%/yr) | -2.924% | -83.3% | $45.86 (1.911%) | in range -235650..-233630, 8 ranges, HYPE 62.97 |
| Project X 0.05% ±20%, own rule | $43.80 | $1.5821 (3.516%, 100.2%/yr) | -2.667% | -76.0% | $45.86 (1.911%) | in range -237910..-233850, 3 ranges, HYPE 62.97 |
| Project X 0.3% ±10%, own rule | $43.41 | $3.8350 (8.522%, 242.9%/yr) | -3.529% | -100.6% | $45.85 (1.892%) | in range -235620..-233520, 8 ranges, HYPE 62.81 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.2845 (2.854%, 81.4%/yr) | -1.114% | -31.8% | $45.00 (0.000%) | LP fees $1.3207 + funding $0.0518 − hedge fees $0.0880 (110 trades); short 0.2170 vs LP 0.2069 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.28 | $3.0391 (6.754%, 192.5%/yr) | -1.607% | -45.8% | $45.00 (0.000%) | LP fees $3.1801 + funding $0.0606 − hedge fees $0.2016 (165 trades); short 0.3981 vs LP 0.3919 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0146 (0.032%, 0.9%/yr) | 0.032% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0844 (0.188%, 5.3%/yr) | 0.188% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0683 (0.152%, 4.3%/yr) | 0.152% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.83% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0831 (0.185%, 5.3%/yr) | 0.185% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.58% realised 24h, HyperLend 3.83% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
