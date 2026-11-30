# Paper book, junior strategies

Marked 2026-11-30T05:51:47Z, 8.54 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.17 | $0.9851 (2.181%, 93.2%/yr) | 2.230% | 95.3% | $47.67 (5.553%) | in range -235650..-233640, 4 ranges, HYPE 67.13 |
| Nest ±20%, own rule | $47.41 | $0.5279 (1.173%, 50.1%/yr) | 5.348% | 228.5% | $47.50 (5.556%) | in range -237550..-233480, 1 range, HYPE 67.13 |
| Project X 0.05% ±10%, own rule | $46.82 | $1.6494 (3.665%, 156.6%/yr) | 4.051% | 173.1% | $47.38 (5.297%) | in range -235680..-233660, 4 ranges, HYPE 67.07 |
| Project X 0.05% ±20%, own rule | $47.65 | $0.8314 (1.848%, 78.9%/yr) | 5.886% | 251.5% | $47.38 (5.297%) | in range -237510..-233440, 1 range, HYPE 67.07 |
| Project X 0.3% ±10%, own rule | $47.11 | $1.9169 (4.260%, 182.0%/yr) | 4.692% | 200.5% | $47.44 (5.418%) | in range -235620..-233580, 4 ranges, HYPE 67.08 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.83 | $0.6771 (1.505%, 64.3%/yr) | -0.388% | -16.6% | $45.00 (0.000%) | LP fees $0.6928 + funding $0.0326 − hedge fees $0.0484 (65 trades); short 0.1673 vs LP 0.1711 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.87 | $1.5091 (3.354%, 143.3%/yr) | -0.278% | -11.9% | $45.00 (0.000%) | LP fees $1.5849 + funding $0.0379 − hedge fees $0.1137 (103 trades); short 0.1964 vs LP 0.2100 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0023 (-0.005%, -0.2%/yr) | -0.005% | -0.2% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0429 (0.095%, 4.1%/yr) | 0.095% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0439 (0.097%, 4.2%/yr) | 0.097% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0437 (0.097%, 4.1%/yr) | 0.097% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.98% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
