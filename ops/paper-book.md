# Paper book, junior strategies

Marked 2026-11-29T21:06:52Z, 8.18 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.43 | $0.9080 (2.010%, 89.7%/yr) | 0.585% | 26.1% | $46.86 (3.757%) | in range -235650..-233640, 4 ranges, HYPE 64.95 |
| Nest ±20%, own rule | $46.89 | $0.4868 (1.082%, 48.3%/yr) | 4.197% | 187.3% | $46.69 (3.757%) | in range -237550..-233480, 1 range, HYPE 64.95 |
| Project X 0.05% ±10%, own rule | $46.08 | $1.5483 (3.441%, 153.6%/yr) | 2.390% | 106.7% | $46.55 (3.451%) | in range -235680..-233660, 4 ranges, HYPE 64.83 |
| Project X 0.05% ±20%, own rule | $47.08 | $0.7714 (1.714%, 76.5%/yr) | 4.622% | 206.3% | $46.55 (3.451%) | in range -237510..-233440, 1 range, HYPE 64.83 |
| Project X 0.3% ±10%, own rule | $46.24 | $1.7574 (3.905%, 174.3%/yr) | 2.753% | 122.9% | $46.58 (3.520%) | in range -235620..-233580, 4 ranges, HYPE 64.78 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.90 | $0.6303 (1.401%, 62.5%/yr) | -0.211% | -9.4% | $45.00 (0.000%) | LP fees $0.6428 + funding $0.0313 − hedge fees $0.0438 (60 trades); short 0.2073 vs LP 0.2184 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.3848 (3.077%, 137.4%/yr) | -0.103% | -4.6% | $45.00 (0.000%) | LP fees $1.4543 + funding $0.0360 − hedge fees $0.1055 (98 trades); short 0.2866 vs LP 0.3059 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0006 (-0.001%, -0.1%/yr) | -0.001% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0411 (0.091%, 4.1%/yr) | 0.091% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0421 (0.094%, 4.2%/yr) | 0.094% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.89% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0419 (0.093%, 4.2%/yr) | 0.093% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.05% realised 24h, HyperLend 3.89% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
