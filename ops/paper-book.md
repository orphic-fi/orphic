# Paper book, junior strategies

Marked 2026-11-30T04:50:36Z, 8.50 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.19 | $0.9822 (2.175%, 93.4%/yr) | 2.269% | 97.4% | $47.70 (5.621%) | in range -235650..-233640, 4 ranges, HYPE 67.21 |
| Nest ±20%, own rule | $47.42 | $0.5264 (1.170%, 50.2%/yr) | 5.380% | 231.0% | $47.53 (5.624%) | in range -237550..-233480, 1 range, HYPE 67.21 |
| Project X 0.05% ±10%, own rule | $46.84 | $1.6429 (3.651%, 156.8%/yr) | 4.095% | 175.9% | $47.43 (5.392%) | in range -235680..-233660, 4 ranges, HYPE 67.19 |
| Project X 0.05% ±20%, own rule | $47.67 | $0.8287 (1.842%, 79.1%/yr) | 5.930% | 254.7% | $47.43 (5.392%) | in range -237510..-233440, 1 range, HYPE 67.19 |
| Project X 0.3% ±10%, own rule | $47.14 | $1.9069 (4.237%, 182.0%/yr) | 4.752% | 204.1% | $47.49 (5.542%) | in range -235620..-233580, 4 ranges, HYPE 67.23 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.82 | $0.6747 (1.499%, 64.4%/yr) | -0.394% | -16.9% | $45.00 (0.000%) | LP fees $0.6906 + funding $0.0325 − hedge fees $0.0484 (65 trades); short 0.1673 vs LP 0.1687 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.87 | $1.5007 (3.335%, 143.2%/yr) | -0.295% | -12.6% | $45.00 (0.000%) | LP fees $1.5767 + funding $0.0377 − hedge fees $0.1137 (103 trades); short 0.1964 vs LP 0.2038 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0010 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0427 (0.095%, 4.1%/yr) | 0.095% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0437 (0.097%, 4.2%/yr) | 0.097% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.92% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0435 (0.097%, 4.1%/yr) | 0.097% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.98% realised 24h, HyperLend 3.92% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
