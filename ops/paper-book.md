# Paper book, junior strategies

Marked 2026-12-01T11:31:20Z, 9.78 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.35 | $1.5190 (3.363%, 125.6%/yr) | 4.840% | 180.7% | $49.00 (8.485%) | in range -234850..-232840, 5 ranges, HYPE 70.68 |
| Nest ±20%, own rule | $48.11 | $0.8124 (1.805%, 67.4%/yr) | 6.919% | 258.3% | $48.82 (8.492%) | in range -235920..-231850, 2 ranges, HYPE 70.68 |
| Project X 0.05% ±10%, own rule | $47.79 | $1.9228 (4.273%, 159.5%/yr) | 6.209% | 231.8% | $48.70 (8.220%) | in range -234910..-232900, 5 ranges, HYPE 70.62 |
| Project X 0.05% ±20%, own rule | $48.36 | $0.9848 (2.188%, 81.7%/yr) | 7.457% | 278.3% | $48.70 (8.220%) | in range -237510..-233440, 1 range, HYPE 70.62 |
| Project X 0.3% ±10%, own rule | $48.08 | $2.2769 (5.060%, 188.9%/yr) | 6.852% | 255.8% | $48.72 (8.266%) | in range -234840..-232800, 5 ranges, HYPE 70.53 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7995 (1.777%, 66.3%/yr) | -0.492% | -18.4% | $45.00 (0.000%) | LP fees $0.8207 + funding $0.0354 − hedge fees $0.0565 (81 trades); short 0.1157 vs LP 0.1013 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.89 | $1.7874 (3.972%, 148.3%/yr) | -0.240% | -8.9% | $45.00 (0.000%) | LP fees $1.8795 + funding $0.0411 − hedge fees $0.1333 (122 trades); short 0.2658 vs LP 0.2607 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0003 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0500 (0.111%, 4.2%/yr) | 0.111% | 4.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0501 (0.111%, 4.2%/yr) | 0.111% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.92% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0499 (0.111%, 4.1%/yr) | 0.111% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.90% realised 24h, HyperLend 5.92% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
