# Paper book, junior strategies

Marked 2026-11-29T06:22:58Z, 7.56 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.59 | $0.7498 (1.660%, 80.1%/yr) | -1.281% | -61.8% | $46.23 (2.351%) | in range -235650..-233640, 4 ranges, HYPE 63.25 |
| Nest ±20%, own rule | $46.35 | $0.4026 (0.895%, 43.2%/yr) | 2.989% | 144.2% | $46.06 (2.349%) | in range -237550..-233480, 1 range, HYPE 63.25 |
| Project X 0.05% ±10%, own rule | $45.36 | $1.4393 (3.199%, 154.3%/yr) | 0.797% | 38.5% | $45.97 (2.160%) | in range -235680..-233660, 4 ranges, HYPE 63.27 |
| Project X 0.05% ±20%, own rule | $46.59 | $0.7104 (1.579%, 76.2%/yr) | 3.523% | 170.0% | $45.97 (2.160%) | in range -237510..-233440, 1 range, HYPE 63.27 |
| Project X 0.3% ±10%, own rule | $45.47 | $1.6027 (3.561%, 171.9%/yr) | 1.045% | 50.4% | $46.03 (2.282%) | in range -235620..-233580, 4 ranges, HYPE 63.28 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.94 | $0.5812 (1.292%, 62.3%/yr) | -0.130% | -6.3% | $45.00 (0.000%) | LP fees $0.5920 + funding $0.0284 − hedge fees $0.0392 (51 trades); short 0.2520 vs LP 0.2528 HYPE; lowest margin 35% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.99 | $1.2636 (2.808%, 135.5%/yr) | -0.033% | -1.6% | $45.00 (0.000%) | LP fees $1.3277 + funding $0.0318 − hedge fees $0.0959 (88 trades); short 0.3743 vs LP 0.3710 HYPE; lowest margin 30% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0008 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0381 (0.085%, 4.1%/yr) | 0.085% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0392 (0.087%, 4.2%/yr) | 0.087% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0390 (0.087%, 4.2%/yr) | 0.087% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.19% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
