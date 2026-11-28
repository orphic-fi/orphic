# Paper book, junior strategies

Marked 2026-11-28T22:15:00Z, 7.22 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.26 | $0.7033 (1.557%, 78.7%/yr) | -1.991% | -100.6% | $46.00 (1.860%) | in range -235650..-233640, 4 ranges, HYPE 62.66 |
| Nest ±20%, own rule | $46.14 | $0.3778 (0.840%, 42.4%/yr) | 2.537% | 128.1% | $45.84 (1.857%) | in range -237550..-233480, 1 range, HYPE 62.66 |
| Project X 0.05% ±10%, own rule | $45.00 | $1.4115 (3.137%, 158.5%/yr) | -0.008% | -0.4% | $45.70 (1.549%) | in range -235680..-233660, 4 ranges, HYPE 62.53 |
| Project X 0.05% ±20%, own rule | $46.34 | $0.6934 (1.541%, 77.8%/yr) | 2.978% | 150.5% | $45.70 (1.549%) | in range -237510..-233440, 1 range, HYPE 62.53 |
| Project X 0.3% ±10%, own rule | $45.10 | $1.5757 (3.502%, 176.9%/yr) | 0.220% | 11.1% | $45.75 (1.678%) | in range -235620..-233580, 4 ranges, HYPE 62.55 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.93 | $0.5666 (1.259%, 63.6%/yr) | -0.145% | -7.3% | $45.00 (0.000%) | LP fees $0.5778 + funding $0.0276 − hedge fees $0.0388 (50 trades); short 0.2663 vs LP 0.2696 HYPE; lowest margin 35% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.98 | $1.2413 (2.758%, 139.4%/yr) | -0.055% | -2.8% | $45.00 (0.000%) | LP fees $1.3057 + funding $0.0307 − hedge fees $0.0950 (87 trades); short 0.4057 vs LP 0.4039 HYPE; lowest margin 30% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0006 (-0.001%, -0.1%/yr) | -0.001% | -0.1% | $45.00 (0.000%) | Hypercore reports 14.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0364 (0.081%, 4.1%/yr) | 0.081% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0376 (0.084%, 4.2%/yr) | 0.084% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.86% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0374 (0.083%, 4.2%/yr) | 0.083% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.22% realised 24h, HyperLend 3.86% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
