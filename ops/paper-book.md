# Paper book, junior strategies

Marked 2026-11-30T12:47:36Z, 8.83 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.72 | $1.0123 (2.241%, 92.6%/yr) | 1.234% | 51.0% | $47.06 (4.206%) | in range -235650..-233640, 4 ranges, HYPE 65.50 |
| Nest ±20%, own rule | $47.07 | $0.5424 (1.205%, 49.8%/yr) | 4.610% | 190.5% | $46.89 (4.206%) | in range -237550..-233480, 1 range, HYPE 65.50 |
| Project X 0.05% ±10%, own rule | $46.41 | $1.6858 (3.746%, 154.8%/yr) | 3.127% | 129.2% | $46.77 (3.934%) | in range -235680..-233660, 4 ranges, HYPE 65.42 |
| Project X 0.05% ±20%, own rule | $47.30 | $0.8423 (1.872%, 77.4%/yr) | 5.102% | 210.9% | $46.77 (3.934%) | in range -237510..-233440, 1 range, HYPE 65.42 |
| Project X 0.3% ±10%, own rule | $46.64 | $1.9600 (4.356%, 180.0%/yr) | 3.638% | 150.4% | $46.79 (3.974%) | in range -235620..-233580, 4 ranges, HYPE 65.33 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.82 | $0.6858 (1.524%, 63.0%/yr) | -0.393% | -16.3% | $45.00 (0.000%) | LP fees $0.7019 + funding $0.0336 − hedge fees $0.0497 (68 trades); short 0.2130 vs LP 0.2061 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.88 | $1.5429 (3.429%, 141.7%/yr) | -0.268% | -11.1% | $45.00 (0.000%) | LP fees $1.6202 + funding $0.0392 − hedge fees $0.1165 (107 trades); short 0.2884 vs LP 0.2835 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0019 (-0.004%, -0.2%/yr) | -0.004% | -0.2% | $45.00 (0.000%) | Hypercore reports 12.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0443 (0.098%, 4.1%/yr) | 0.098% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0452 (0.100%, 4.2%/yr) | 0.100% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0450 (0.100%, 4.1%/yr) | 0.100% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.95% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
