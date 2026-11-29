# Paper book, junior strategies

Marked 2026-11-29T18:42:43Z, 8.08 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.81 | $0.8221 (1.820%, 82.3%/yr) | 1.422% | 64.2% | $47.40 (4.943%) | in range -235650..-233640, 4 ranges, HYPE 66.39 |
| Nest ±20%, own rule | $47.17 | $0.4411 (0.980%, 44.3%/yr) | 4.825% | 218.0% | $47.23 (4.945%) | in range -237550..-233480, 1 range, HYPE 66.39 |
| Project X 0.05% ±10%, own rule | $46.53 | $1.5411 (3.425%, 154.7%/yr) | 3.407% | 153.9% | $47.11 (4.698%) | in range -235680..-233660, 4 ranges, HYPE 66.35 |
| Project X 0.05% ±20%, own rule | $47.44 | $0.7744 (1.721%, 77.8%/yr) | 5.423% | 245.1% | $47.11 (4.698%) | in range -237510..-233440, 1 range, HYPE 66.35 |
| Project X 0.3% ±10%, own rule | $46.71 | $1.7452 (3.878%, 175.2%/yr) | 3.803% | 171.9% | $47.13 (4.727%) | in range -235620..-233580, 4 ranges, HYPE 66.24 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.91 | $0.6327 (1.406%, 63.5%/yr) | -0.211% | -9.5% | $45.00 (0.000%) | LP fees $0.6453 + funding $0.0308 − hedge fees $0.0434 (59 trades); short 0.1941 vs LP 0.1860 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.3754 (3.056%, 138.1%/yr) | -0.107% | -4.8% | $45.00 (0.000%) | LP fees $1.4444 + funding $0.0354 − hedge fees $0.1044 (96 trades); short 0.2498 vs LP 0.2436 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0007 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0406 (0.090%, 4.1%/yr) | 0.090% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0416 (0.093%, 4.2%/yr) | 0.093% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.88% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0414 (0.092%, 4.2%/yr) | 0.092% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.05% realised 24h, HyperLend 3.88% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
