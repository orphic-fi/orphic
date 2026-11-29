# Paper book, junior strategies

Marked 2026-11-29T20:51:33Z, 8.17 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.55 | $0.9008 (1.994%, 89.1%/yr) | 0.861% | 38.5% | $47.00 (4.069%) | in range -235650..-233640, 4 ranges, HYPE 65.33 |
| Nest ±20%, own rule | $46.98 | $0.4830 (1.073%, 48.0%/yr) | 4.391% | 196.3% | $46.83 (4.069%) | in range -237550..-233480, 1 range, HYPE 65.33 |
| Project X 0.05% ±10%, own rule | $46.20 | $1.5467 (3.437%, 153.6%/yr) | 2.670% | 119.3% | $46.69 (3.763%) | in range -235680..-233660, 4 ranges, HYPE 65.21 |
| Project X 0.05% ±20%, own rule | $47.18 | $0.7722 (1.716%, 76.7%/yr) | 4.835% | 216.1% | $46.69 (3.763%) | in range -237510..-233440, 1 range, HYPE 65.21 |
| Project X 0.3% ±10%, own rule | $46.35 | $1.7525 (3.895%, 174.1%/yr) | 3.009% | 134.5% | $46.71 (3.794%) | in range -235620..-233580, 4 ranges, HYPE 65.11 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.90 | $0.6312 (1.403%, 62.7%/yr) | -0.211% | -9.5% | $45.00 (0.000%) | LP fees $0.6435 + funding $0.0311 − hedge fees $0.0434 (59 trades); short 0.1941 vs LP 0.2102 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.3813 (3.070%, 137.2%/yr) | -0.110% | -4.9% | $45.00 (0.000%) | LP fees $1.4504 + funding $0.0358 − hedge fees $0.1049 (97 trades); short 0.2644 vs LP 0.2916 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0007 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0411 (0.091%, 4.1%/yr) | 0.091% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0421 (0.093%, 4.2%/yr) | 0.093% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.88% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0419 (0.093%, 4.2%/yr) | 0.093% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.05% realised 24h, HyperLend 3.88% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
