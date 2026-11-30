# Paper book, junior strategies

Marked 2026-11-30T08:49:00Z, 8.67 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.04 | $0.9968 (2.207%, 93.0%/yr) | 1.929% | 81.2% | $47.47 (5.095%) | in range -235650..-233640, 4 ranges, HYPE 66.57 |
| Nest ±20%, own rule | $47.30 | $0.5342 (1.187%, 50.0%/yr) | 5.117% | 215.5% | $47.29 (5.097%) | in range -237550..-233480, 1 range, HYPE 66.57 |
| Project X 0.05% ±10%, own rule | $46.68 | $1.6636 (3.697%, 155.7%/yr) | 3.733% | 157.3% | $47.15 (4.774%) | in range -235680..-233660, 4 ranges, HYPE 66.44 |
| Project X 0.05% ±20%, own rule | $47.52 | $0.8357 (1.857%, 78.2%/yr) | 5.603% | 236.0% | $47.15 (4.774%) | in range -237510..-233440, 1 range, HYPE 66.44 |
| Project X 0.3% ±10%, own rule | $46.96 | $1.9336 (4.297%, 181.0%/yr) | 4.353% | 183.3% | $47.20 (4.895%) | in range -235620..-233580, 4 ranges, HYPE 66.44 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.83 | $0.6808 (1.513%, 63.7%/yr) | -0.379% | -16.0% | $45.00 (0.000%) | LP fees $0.6964 + funding $0.0330 − hedge fees $0.0486 (66 trades); short 0.1761 vs LP 0.1844 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.89 | $1.5224 (3.383%, 142.5%/yr) | -0.252% | -10.6% | $45.00 (0.000%) | LP fees $1.5986 + funding $0.0384 − hedge fees $0.1146 (105 trades); short 0.2242 vs LP 0.2363 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0018 (-0.004%, -0.2%/yr) | -0.004% | -0.2% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0435 (0.097%, 4.1%/yr) | 0.097% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0444 (0.099%, 4.2%/yr) | 0.099% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0442 (0.098%, 4.1%/yr) | 0.098% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.95% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
