# Paper book, junior strategies

Marked 2026-11-29T09:36:45Z, 7.70 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.86 | $0.7590 (1.680%, 79.7%/yr) | -2.877% | -136.4% | $45.66 (1.105%) | in range -235650..-233640, 4 ranges, HYPE 61.74 |
| Nest ±20%, own rule | $45.88 | $0.4074 (0.905%, 42.9%/yr) | 1.950% | 92.4% | $45.50 (1.101%) | in range -237550..-233480, 1 range, HYPE 61.74 |
| Project X 0.05% ±10%, own rule | $44.60 | $1.4523 (3.227%, 153.0%/yr) | -0.886% | -42.0% | $45.37 (0.824%) | in range -235680..-233660, 4 ranges, HYPE 61.65 |
| Project X 0.05% ±20%, own rule | $46.07 | $0.7098 (1.577%, 74.8%/yr) | 2.369% | 112.3% | $45.37 (0.824%) | in range -237510..-233440, 1 range, HYPE 61.65 |
| Project X 0.3% ±10%, own rule | $44.77 | $1.6266 (3.615%, 171.4%/yr) | -0.518% | -24.6% | $45.48 (1.059%) | in range -235620..-233580, 4 ranges, HYPE 61.80 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.93 | $0.5804 (1.290%, 61.2%/yr) | -0.163% | -7.7% | $45.00 (0.000%) | LP fees $0.5915 + funding $0.0290 − hedge fees $0.0400 (52 trades); short 0.2828 vs LP 0.2902 HYPE; lowest margin 35% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.98 | $1.2827 (2.851%, 135.1%/yr) | -0.048% | -2.3% | $45.00 (0.000%) | LP fees $1.3473 + funding $0.0327 − hedge fees $0.0973 (89 trades); short 0.4241 vs LP 0.4387 HYPE; lowest margin 30% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0010 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0388 (0.086%, 4.1%/yr) | 0.086% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0398 (0.089%, 4.2%/yr) | 0.089% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0396 (0.088%, 4.2%/yr) | 0.088% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.15% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
