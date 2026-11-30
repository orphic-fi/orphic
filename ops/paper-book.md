# Paper book, junior strategies

Marked 2026-11-30T14:47:50Z, 8.91 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.52 | $1.0263 (2.272%, 93.0%/yr) | 0.779% | 31.9% | $46.83 (3.684%) | in range -235650..-233640, 4 ranges, HYPE 64.87 |
| Nest ±20%, own rule | $46.93 | $0.5499 (1.222%, 50.0%/yr) | 4.288% | 175.6% | $46.66 (3.684%) | in range -237550..-233480, 1 range, HYPE 64.87 |
| Project X 0.05% ±10%, own rule | $46.23 | $1.7084 (3.796%, 155.4%/yr) | 2.737% | 112.1% | $46.55 (3.442%) | in range -235680..-233660, 4 ranges, HYPE 64.82 |
| Project X 0.05% ±20%, own rule | $47.16 | $0.8509 (1.891%, 77.4%/yr) | 4.792% | 196.2% | $46.55 (3.442%) | in range -237510..-233440, 1 range, HYPE 64.82 |
| Project X 0.3% ±10%, own rule | $46.44 | $1.9981 (4.440%, 181.8%/yr) | 3.190% | 130.6% | $46.54 (3.421%) | in range -235620..-233580, 4 ranges, HYPE 64.66 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.82 | $0.6928 (1.540%, 63.0%/yr) | -0.391% | -16.0% | $45.00 (0.000%) | LP fees $0.7090 + funding $0.0340 − hedge fees $0.0502 (69 trades); short 0.2308 vs LP 0.2191 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.90 | $1.5736 (3.497%, 143.2%/yr) | -0.224% | -9.2% | $45.00 (0.000%) | LP fees $1.6514 + funding $0.0396 − hedge fees $0.1174 (108 trades); short 0.3222 vs LP 0.3126 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0007 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0446 (0.099%, 4.1%/yr) | 0.099% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0456 (0.101%, 4.2%/yr) | 0.101% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0454 (0.101%, 4.1%/yr) | 0.101% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.91% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
