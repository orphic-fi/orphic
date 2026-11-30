# Paper book, junior strategies

Marked 2026-11-30T00:05:52Z, 8.30 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.76 | $0.9501 (2.104%, 92.5%/yr) | 1.320% | 58.0% | $47.18 (4.464%) | in range -235650..-233640, 4 ranges, HYPE 65.81 |
| Nest ±20%, own rule | $47.11 | $0.5093 (1.132%, 49.8%/yr) | 4.696% | 206.5% | $47.01 (4.465%) | in range -237550..-233480, 1 range, HYPE 65.81 |
| Project X 0.05% ±10%, own rule | $46.48 | $1.5851 (3.522%, 154.9%/yr) | 3.284% | 144.4% | $46.98 (4.403%) | in range -235680..-233660, 4 ranges, HYPE 65.99 |
| Project X 0.05% ±20%, own rule | $47.38 | $0.7947 (1.766%, 77.6%/yr) | 5.292% | 232.7% | $46.98 (4.403%) | in range -237510..-233440, 1 range, HYPE 65.99 |
| Project X 0.3% ±10%, own rule | $46.65 | $1.8103 (4.023%, 176.9%/yr) | 3.665% | 161.1% | $46.97 (4.381%) | in range -235620..-233580, 4 ranges, HYPE 65.82 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.85 | $0.6480 (1.440%, 63.3%/yr) | -0.335% | -14.7% | $45.00 (0.000%) | LP fees $0.6623 + funding $0.0318 − hedge fees $0.0461 (62 trades); short 0.1967 vs LP 0.1937 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.87 | $1.4248 (3.166%, 139.2%/yr) | -0.278% | -12.2% | $45.00 (0.000%) | LP fees $1.4977 + funding $0.0368 − hedge fees $0.1097 (100 trades); short 0.2676 vs LP 0.2617 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0011 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0417 (0.093%, 4.1%/yr) | 0.093% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0427 (0.095%, 4.2%/yr) | 0.095% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0425 (0.094%, 4.2%/yr) | 0.094% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.02% realised 24h, HyperLend 3.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
