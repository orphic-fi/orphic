# Paper book, junior strategies

Marked 2026-12-01T12:32:12Z, 9.82 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.35 | $1.5262 (3.379%, 125.6%/yr) | 4.838% | 179.8% | $48.99 (8.463%) | in range -234850..-232840, 5 ranges, HYPE 70.65 |
| Nest ±20%, own rule | $48.11 | $0.8162 (1.814%, 67.4%/yr) | 6.908% | 256.7% | $48.81 (8.470%) | in range -235920..-231850, 2 ranges, HYPE 70.65 |
| Project X 0.05% ±10%, own rule | $47.79 | $1.9319 (4.293%, 159.6%/yr) | 6.210% | 230.8% | $48.69 (8.197%) | in range -234910..-232900, 5 ranges, HYPE 70.59 |
| Project X 0.05% ±20%, own rule | $48.36 | $0.9891 (2.198%, 81.7%/yr) | 7.459% | 277.2% | $48.69 (8.197%) | in range -237510..-233440, 1 range, HYPE 70.59 |
| Project X 0.3% ±10%, own rule | $48.17 | $2.2881 (5.085%, 189.0%/yr) | 7.049% | 262.0% | $48.81 (8.460%) | in range -234840..-232800, 5 ranges, HYPE 70.76 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.8032 (1.785%, 66.3%/yr) | -0.482% | -17.9% | $45.00 (0.000%) | LP fees $0.8242 + funding $0.0355 − hedge fees $0.0565 (81 trades); short 0.1157 vs LP 0.1019 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.90 | $1.7963 (3.992%, 148.4%/yr) | -0.225% | -8.3% | $45.00 (0.000%) | LP fees $1.8883 + funding $0.0413 − hedge fees $0.1333 (122 trades); short 0.2658 vs LP 0.2522 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0006 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0504 (0.112%, 4.2%/yr) | 0.112% | 4.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0504 (0.112%, 4.2%/yr) | 0.112% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.69% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0502 (0.112%, 4.1%/yr) | 0.112% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 5.00% realised 24h, HyperLend 5.69% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
