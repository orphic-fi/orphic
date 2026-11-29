# Paper book, junior strategies

Marked 2026-11-29T04:16:07Z, 7.48 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.18 | $0.7428 (1.645%, 80.3%/yr) | -2.176% | -106.3% | $45.91 (1.648%) | in range -235650..-233640, 4 ranges, HYPE 62.40 |
| Nest ±20%, own rule | $46.08 | $0.3988 (0.886%, 43.3%/yr) | 2.406% | 117.4% | $45.74 (1.645%) | in range -237550..-233480, 1 range, HYPE 62.40 |
| Project X 0.05% ±10%, own rule | $44.92 | $1.4279 (3.173%, 154.9%/yr) | -0.167% | -8.2% | $45.63 (1.396%) | in range -235680..-233660, 4 ranges, HYPE 62.34 |
| Project X 0.05% ±20%, own rule | $46.29 | $0.7007 (1.557%, 76.0%/yr) | 2.863% | 139.8% | $45.63 (1.396%) | in range -237510..-233440, 1 range, HYPE 62.34 |
| Project X 0.3% ±10%, own rule | $45.06 | $1.5876 (3.528%, 172.3%/yr) | 0.130% | 6.4% | $45.72 (1.590%) | in range -235620..-233580, 4 ranges, HYPE 62.44 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.94 | $0.5731 (1.274%, 62.2%/yr) | -0.131% | -6.4% | $45.00 (0.000%) | LP fees $0.5839 + funding $0.0279 − hedge fees $0.0388 (50 trades); short 0.2663 vs LP 0.2739 HYPE; lowest margin 35% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.99 | $1.2516 (2.781%, 135.8%/yr) | -0.031% | -1.5% | $45.00 (0.000%) | LP fees $1.3154 + funding $0.0312 − hedge fees $0.0950 (87 trades); short 0.4057 vs LP 0.4088 HYPE; lowest margin 30% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0004 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 13.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0376 (0.084%, 4.1%/yr) | 0.084% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0388 (0.086%, 4.2%/yr) | 0.086% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0386 (0.086%, 4.2%/yr) | 0.086% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.19% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
