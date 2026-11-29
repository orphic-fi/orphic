# Paper book, junior strategies

Marked 2026-11-29T23:30:52Z, 8.28 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.15 | $0.9407 (2.083%, 91.8%/yr) | -0.035% | -1.6% | $46.55 (3.075%) | in range -235650..-233640, 4 ranges, HYPE 64.13 |
| Nest ±20%, own rule | $46.69 | $0.5043 (1.121%, 49.4%/yr) | 3.761% | 165.9% | $46.38 (3.073%) | in range -237550..-233480, 1 range, HYPE 64.13 |
| Project X 0.05% ±10%, own rule | $45.86 | $1.5689 (3.487%, 153.7%/yr) | 1.910% | 84.2% | $46.31 (2.914%) | in range -235680..-233660, 4 ranges, HYPE 64.18 |
| Project X 0.05% ±20%, own rule | $46.91 | $0.7788 (1.731%, 76.3%/yr) | 4.255% | 187.6% | $46.31 (2.914%) | in range -237510..-233440, 1 range, HYPE 64.18 |
| Project X 0.3% ±10%, own rule | $45.99 | $1.7848 (3.966%, 174.9%/yr) | 2.195% | 96.8% | $46.32 (2.928%) | in range -235620..-233580, 4 ranges, HYPE 64.06 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.89 | $0.6358 (1.413%, 62.3%/yr) | -0.245% | -10.8% | $45.00 (0.000%) | LP fees $0.6490 + funding $0.0316 − hedge fees $0.0448 (61 trades); short 0.2407 vs LP 0.2327 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.94 | $1.4061 (3.125%, 137.8%/yr) | -0.140% | -6.2% | $45.00 (0.000%) | LP fees $1.4768 + funding $0.0365 − hedge fees $0.1073 (99 trades); short 0.3483 vs LP 0.3374 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0001 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 13.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0416 (0.092%, 4.1%/yr) | 0.092% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0426 (0.095%, 4.2%/yr) | 0.095% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0424 (0.094%, 4.2%/yr) | 0.094% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.02% realised 24h, HyperLend 3.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
