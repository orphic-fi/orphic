# Paper book, junior strategies

Marked 2026-11-29T22:44:56Z, 8.25 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.89 | $0.9334 (2.067%, 91.5%/yr) | -0.615% | -27.2% | $46.32 (2.569%) | in range -235650..-233640, 4 ranges, HYPE 63.52 |
| Nest ±20%, own rule | $46.52 | $0.5004 (1.112%, 49.2%/yr) | 3.376% | 149.4% | $46.16 (2.567%) | in range -237550..-233480, 1 range, HYPE 63.52 |
| Project X 0.05% ±10%, own rule | $45.58 | $1.5587 (3.464%, 153.3%/yr) | 1.282% | 56.7% | $46.06 (2.352%) | in range -235680..-233660, 4 ranges, HYPE 63.50 |
| Project X 0.05% ±20%, own rule | $46.71 | $0.7708 (1.713%, 75.8%/yr) | 3.810% | 168.6% | $46.06 (2.352%) | in range -237510..-233440, 1 range, HYPE 63.50 |
| Project X 0.3% ±10%, own rule | $45.80 | $1.7685 (3.930%, 174.0%/yr) | 1.779% | 78.7% | $46.17 (2.591%) | in range -235620..-233580, 4 ranges, HYPE 63.66 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.89 | $0.6289 (1.398%, 61.9%/yr) | -0.252% | -11.1% | $45.00 (0.000%) | LP fees $0.6423 + funding $0.0314 − hedge fees $0.0448 (61 trades); short 0.2407 vs LP 0.2479 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.93 | $1.3924 (3.094%, 137.0%/yr) | -0.166% | -7.3% | $45.00 (0.000%) | LP fees $1.4634 + funding $0.0363 − hedge fees $0.1073 (99 trades); short 0.3483 vs LP 0.3554 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0005 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 13.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0414 (0.092%, 4.1%/yr) | 0.092% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0424 (0.094%, 4.2%/yr) | 0.094% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0422 (0.094%, 4.2%/yr) | 0.094% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.02% realised 24h, HyperLend 3.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
