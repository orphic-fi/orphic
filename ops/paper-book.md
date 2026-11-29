# Paper book, junior strategies

Marked 2026-11-29T10:22:38Z, 7.73 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.57 | $0.7635 (1.690%, 79.8%/yr) | -3.520% | -166.2% | $45.46 (0.653%) | in range -235650..-233640, 4 ranges, HYPE 61.20 |
| Nest ±20%, own rule | $45.69 | $0.4099 (0.911%, 43.0%/yr) | 1.539% | 72.7% | $45.29 (0.648%) | in range -237550..-233480, 1 range, HYPE 61.20 |
| Project X 0.05% ±10%, own rule | $44.33 | $1.4583 (3.241%, 153.0%/yr) | -1.493% | -70.5% | $45.18 (0.394%) | in range -235680..-233660, 4 ranges, HYPE 61.13 |
| Project X 0.05% ±20%, own rule | $45.88 | $0.7105 (1.579%, 74.5%/yr) | 1.966% | 92.8% | $45.18 (0.394%) | in range -237510..-233440, 1 range, HYPE 61.13 |
| Project X 0.3% ±10%, own rule | $44.38 | $1.6367 (3.637%, 171.7%/yr) | -1.370% | -64.7% | $45.21 (0.471%) | in range -235620..-233580, 4 ranges, HYPE 61.09 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.92 | $0.5812 (1.292%, 61.0%/yr) | -0.171% | -8.1% | $45.00 (0.000%) | LP fees $0.5921 + funding $0.0292 − hedge fees $0.0400 (52 trades); short 0.2828 vs LP 0.3025 HYPE; lowest margin 35% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.97 | $1.2913 (2.870%, 135.5%/yr) | -0.074% | -3.5% | $45.00 (0.000%) | LP fees $1.3556 + funding $0.0330 − hedge fees $0.0973 (89 trades); short 0.4241 vs LP 0.4721 HYPE; lowest margin 30% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0011 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0389 (0.086%, 4.1%/yr) | 0.086% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0400 (0.089%, 4.2%/yr) | 0.089% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0398 (0.088%, 4.2%/yr) | 0.088% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.12% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
