# Paper book, junior strategies

Marked 2026-11-30T12:12:35Z, 8.81 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.51 | $1.0089 (2.234%, 92.6%/yr) | 0.757% | 31.4% | $46.84 (3.701%) | in range -235650..-233640, 4 ranges, HYPE 64.89 |
| Nest ±20%, own rule | $46.93 | $0.5406 (1.201%, 49.8%/yr) | 4.279% | 177.3% | $46.67 (3.701%) | in range -237550..-233480, 1 range, HYPE 64.89 |
| Project X 0.05% ±10%, own rule | $46.20 | $1.6799 (3.733%, 154.7%/yr) | 2.668% | 110.6% | $46.55 (3.435%) | in range -235680..-233660, 4 ranges, HYPE 64.81 |
| Project X 0.05% ±20%, own rule | $47.14 | $0.8367 (1.859%, 77.1%/yr) | 4.756% | 197.1% | $46.55 (3.435%) | in range -237510..-233440, 1 range, HYPE 64.81 |
| Project X 0.3% ±10%, own rule | $46.38 | $1.9495 (4.332%, 179.6%/yr) | 3.077% | 127.5% | $46.54 (3.417%) | in range -235620..-233580, 4 ranges, HYPE 64.66 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.82 | $0.6812 (1.514%, 62.7%/yr) | -0.396% | -16.4% | $45.00 (0.000%) | LP fees $0.6972 + funding $0.0336 − hedge fees $0.0497 (68 trades); short 0.2130 vs LP 0.2192 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.87 | $1.5343 (3.410%, 141.3%/yr) | -0.295% | -12.2% | $45.00 (0.000%) | LP fees $1.6116 + funding $0.0392 − hedge fees $0.1165 (107 trades); short 0.2884 vs LP 0.3125 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0022 (-0.005%, -0.2%/yr) | -0.005% | -0.2% | $45.00 (0.000%) | Hypercore reports 12.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0441 (0.098%, 4.1%/yr) | 0.098% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0451 (0.100%, 4.2%/yr) | 0.100% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0449 (0.100%, 4.1%/yr) | 0.100% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.95% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
