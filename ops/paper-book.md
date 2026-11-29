# Paper book, junior strategies

Marked 2026-11-29T21:58:59Z, 8.21 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.98 | $0.9281 (2.055%, 91.3%/yr) | -0.406% | -18.0% | $46.41 (2.763%) | in range -235650..-233640, 4 ranges, HYPE 63.75 |
| Nest ±20%, own rule | $46.58 | $0.4976 (1.106%, 49.1%/yr) | 3.517% | 156.3% | $46.24 (2.761%) | in range -237550..-233480, 1 range, HYPE 63.75 |
| Project X 0.05% ±10%, own rule | $45.67 | $1.5542 (3.454%, 153.5%/yr) | 1.491% | 66.2% | $46.15 (2.550%) | in range -235680..-233660, 4 ranges, HYPE 63.74 |
| Project X 0.05% ±20%, own rule | $46.78 | $0.7696 (1.710%, 76.0%/yr) | 3.960% | 176.0% | $46.15 (2.550%) | in range -237510..-233440, 1 range, HYPE 63.74 |
| Project X 0.3% ±10%, own rule | $45.86 | $1.7661 (3.925%, 174.4%/yr) | 1.920% | 85.3% | $46.22 (2.719%) | in range -235620..-233580, 4 ranges, HYPE 63.81 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.88 | $0.6287 (1.397%, 62.1%/yr) | -0.259% | -11.5% | $45.00 (0.000%) | LP fees $0.6413 + funding $0.0313 − hedge fees $0.0438 (60 trades); short 0.2073 vs LP 0.2425 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.92 | $1.3920 (3.093%, 137.5%/yr) | -0.167% | -7.4% | $45.00 (0.000%) | LP fees $1.4615 + funding $0.0360 − hedge fees $0.1055 (98 trades); short 0.2866 vs LP 0.3485 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0006 (-0.001%, -0.1%/yr) | -0.001% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0413 (0.092%, 4.1%/yr) | 0.092% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0423 (0.094%, 4.2%/yr) | 0.094% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.90% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0421 (0.094%, 4.2%/yr) | 0.094% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.05% realised 24h, HyperLend 3.90% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
