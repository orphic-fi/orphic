# Paper book, junior strategies

Marked 2026-12-04T12:24:55Z, 12.82 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.02 | $1.9006 (4.208%, 119.9%/yr) | -2.528% | -72.0% | $46.47 (2.885%) | in range -236260..-234240, 8 ranges, HYPE 63.90 |
| Nest ±20%, own rule | $43.62 | $1.1527 (2.562%, 73.0%/yr) | -3.057% | -87.1% | $46.30 (2.883%) | in range -237970..-233900, 3 ranges, HYPE 63.90 |
| Project X 0.05% ±10%, own rule | $44.25 | $3.0776 (6.839%, 194.8%/yr) | -1.671% | -47.6% | $46.37 (3.037%) | in range -235650..-233630, 8 ranges, HYPE 64.33 |
| Project X 0.05% ±20%, own rule | $44.10 | $1.5889 (3.531%, 100.6%/yr) | -2.004% | -57.1% | $46.37 (3.037%) | in range -237910..-233850, 3 ranges, HYPE 64.33 |
| Project X 0.3% ±10%, own rule | $44.06 | $3.8561 (8.569%, 244.1%/yr) | -2.098% | -59.7% | $46.40 (3.107%) | in range -235620..-233520, 8 ranges, HYPE 64.28 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.47 | $1.2905 (2.868%, 81.7%/yr) | -1.186% | -33.8% | $45.00 (0.000%) | LP fees $1.3268 + funding $0.0518 − hedge fees $0.0880 (110 trades); short 0.2170 vs LP 0.1759 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.23 | $3.0569 (6.793%, 193.5%/yr) | -1.703% | -48.5% | $45.00 (0.000%) | LP fees $3.1979 + funding $0.0606 − hedge fees $0.2016 (165 trades); short 0.3981 vs LP 0.3295 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0149 (0.033%, 0.9%/yr) | 0.033% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0844 (0.188%, 5.3%/yr) | 0.188% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0683 (0.152%, 4.3%/yr) | 0.152% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.83% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0832 (0.185%, 5.3%/yr) | 0.185% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.54% realised 24h, HyperLend 3.83% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
