# Paper book, junior strategies

Marked 2026-12-01T13:49:14Z, 9.87 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.95 | $1.5390 (3.408%, 126.0%/yr) | 3.948% | 146.0% | $48.55 (7.503%) | in range -234850..-232840, 5 ranges, HYPE 69.49 |
| Nest ±20%, own rule | $47.69 | $0.8230 (1.829%, 67.6%/yr) | 5.985% | 221.3% | $48.38 (7.509%) | in range -235920..-231850, 2 ranges, HYPE 69.49 |
| Project X 0.05% ±10%, own rule | $47.42 | $1.9413 (4.314%, 159.5%/yr) | 5.369% | 198.5% | $48.26 (7.238%) | in range -234910..-232900, 5 ranges, HYPE 69.43 |
| Project X 0.05% ±20%, own rule | $48.20 | $0.9853 (2.189%, 80.9%/yr) | 7.118% | 263.1% | $48.26 (7.238%) | in range -237510..-233440, 1 range, HYPE 69.43 |
| Project X 0.3% ±10%, own rule | $47.75 | $2.3017 (5.115%, 189.1%/yr) | 6.119% | 226.2% | $48.35 (7.448%) | in range -234840..-232800, 5 ranges, HYPE 69.54 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7998 (1.777%, 65.7%/yr) | -0.488% | -18.0% | $45.00 (0.000%) | LP fees $0.8210 + funding $0.0356 − hedge fees $0.0568 (82 trades); short 0.1060 vs LP 0.1245 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.90 | $1.8071 (4.016%, 148.5%/yr) | -0.225% | -8.3% | $45.00 (0.000%) | LP fees $1.8989 + funding $0.0416 − hedge fees $0.1333 (122 trades); short 0.2658 vs LP 0.2974 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0001 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0511 (0.113%, 4.2%/yr) | 0.113% | 4.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0508 (0.113%, 4.2%/yr) | 0.113% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0506 (0.112%, 4.2%/yr) | 0.112% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 5.34% realised 24h, HyperLend 5.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
