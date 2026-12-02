# Paper book, junior strategies

Marked 2026-12-02T11:23:46Z, 10.77 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.63 | $1.7258 (3.821%, 129.5%/yr) | 1.032% | 35.0% | $47.33 (4.793%) | in range -234850..-232840, 5 ranges, HYPE 66.21 |
| Nest ±20%, own rule | $46.43 | $0.9215 (2.048%, 69.4%/yr) | 3.174% | 107.5% | $47.16 (4.794%) | in range -235920..-231850, 2 ranges, HYPE 66.21 |
| Project X 0.05% ±10%, own rule | $46.31 | $2.1168 (4.704%, 159.4%/yr) | 2.921% | 99.0% | $47.16 (4.809%) | in range -234910..-232900, 5 ranges, HYPE 66.48 |
| Project X 0.05% ±20%, own rule | $46.57 | $1.0865 (2.415%, 81.8%/yr) | 3.498% | 118.5% | $47.16 (4.809%) | in range -235870..-231810, 2 ranges, HYPE 66.48 |
| Project X 0.3% ±10%, own rule | $46.50 | $2.5239 (5.609%, 190.0%/yr) | 3.340% | 113.2% | $47.16 (4.803%) | in range -234840..-232800, 5 ranges, HYPE 66.33 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.77 | $0.8770 (1.949%, 66.0%/yr) | -0.522% | -17.7% | $45.00 (0.000%) | LP fees $0.9002 + funding $0.0413 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3519 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.01 | $1.9800 (4.400%, 149.1%/yr) | 0.017% | 0.6% | $45.00 (0.000%) | LP fees $2.0719 + funding $0.0480 − hedge fees $0.1399 (130 trades); short 0.4294 vs LP 0.4227 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0004 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0624 (0.139%, 4.7%/yr) | 0.139% | 4.7% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0567 (0.126%, 4.3%/yr) | 0.126% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.15% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0612 (0.136%, 4.6%/yr) | 0.136% | 4.6% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.10% realised 24h, HyperLend 5.15% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
