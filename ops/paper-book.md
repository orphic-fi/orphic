# Paper book, junior strategies

Marked 2026-11-29T15:17:19Z, 7.93 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.02 | $0.7936 (1.757%, 80.8%/yr) | -0.328% | -15.1% | $46.57 (3.109%) | in range -235650..-233640, 4 ranges, HYPE 64.17 |
| Nest ±20%, own rule | $46.63 | $0.4259 (0.946%, 43.5%/yr) | 3.612% | 166.2% | $46.40 (3.108%) | in range -237550..-233480, 1 range, HYPE 64.17 |
| Project X 0.05% ±10%, own rule | $45.88 | $1.5078 (3.351%, 154.1%/yr) | 1.948% | 89.6% | $46.39 (3.086%) | in range -235680..-233660, 4 ranges, HYPE 64.39 |
| Project X 0.05% ±20%, own rule | $46.94 | $0.7494 (1.665%, 76.6%/yr) | 4.315% | 198.5% | $46.39 (3.086%) | in range -237510..-233440, 1 range, HYPE 64.39 |
| Project X 0.3% ±10%, own rule | $45.98 | $1.7021 (3.782%, 174.0%/yr) | 2.177% | 100.1% | $46.39 (3.080%) | in range -235620..-233580, 4 ranges, HYPE 64.25 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.91 | $0.6123 (1.361%, 62.6%/yr) | -0.209% | -9.6% | $45.00 (0.000%) | LP fees $0.6245 + funding $0.0302 − hedge fees $0.0424 (56 trades); short 0.2306 vs LP 0.2279 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.3417 (2.982%, 137.2%/yr) | -0.108% | -5.0% | $45.00 (0.000%) | LP fees $1.4091 + funding $0.0347 − hedge fees $0.1020 (93 trades); short 0.3323 vs LP 0.3288 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0008 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0399 (0.089%, 4.1%/yr) | 0.089% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0410 (0.091%, 4.2%/yr) | 0.091% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.92% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0408 (0.091%, 4.2%/yr) | 0.091% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.08% realised 24h, HyperLend 3.92% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
