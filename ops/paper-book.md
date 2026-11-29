# Paper book, junior strategies

Marked 2026-11-29T09:06:09Z, 7.68 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.00 | $0.7577 (1.678%, 79.8%/yr) | -2.582% | -122.8% | $45.76 (1.320%) | in range -235650..-233640, 4 ranges, HYPE 62.01 |
| Nest ±20%, own rule | $45.96 | $0.4068 (0.904%, 43.0%/yr) | 2.139% | 101.7% | $45.59 (1.316%) | in range -237550..-233480, 1 range, HYPE 62.01 |
| Project X 0.05% ±10%, own rule | $44.75 | $1.4511 (3.225%, 153.3%/yr) | -0.551% | -26.2% | $45.48 (1.068%) | in range -235680..-233660, 4 ranges, HYPE 61.94 |
| Project X 0.05% ±20%, own rule | $46.17 | $0.7105 (1.579%, 75.1%/yr) | 2.594% | 123.3% | $45.48 (1.068%) | in range -237510..-233440, 1 range, HYPE 61.94 |
| Project X 0.3% ±10%, own rule | $44.90 | $1.6247 (3.610%, 171.7%/yr) | -0.214% | -10.2% | $45.57 (1.277%) | in range -235620..-233580, 4 ranges, HYPE 62.07 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.93 | $0.5810 (1.291%, 61.4%/yr) | -0.162% | -7.7% | $45.00 (0.000%) | LP fees $0.5921 + funding $0.0290 − hedge fees $0.0400 (52 trades); short 0.2828 vs LP 0.2832 HYPE; lowest margin 35% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.98 | $1.2811 (2.847%, 135.4%/yr) | -0.048% | -2.3% | $45.00 (0.000%) | LP fees $1.3457 + funding $0.0327 − hedge fees $0.0973 (89 trades); short 0.4241 vs LP 0.4264 HYPE; lowest margin 30% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0010 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0386 (0.086%, 4.1%/yr) | 0.086% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0397 (0.088%, 4.2%/yr) | 0.088% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0395 (0.088%, 4.2%/yr) | 0.088% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.12% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
