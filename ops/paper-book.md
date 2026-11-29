# Paper book, junior strategies

Marked 2026-11-29T14:55:51Z, 7.92 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.00 | $0.7916 (1.753%, 80.8%/yr) | -0.370% | -17.1% | $46.55 (3.073%) | in range -235650..-233640, 4 ranges, HYPE 64.13 |
| Nest ±20%, own rule | $46.61 | $0.4249 (0.944%, 43.5%/yr) | 3.584% | 165.2% | $46.38 (3.072%) | in range -237550..-233480, 1 range, HYPE 64.13 |
| Project X 0.05% ±10%, own rule | $45.82 | $1.5053 (3.345%, 154.2%/yr) | 1.826% | 84.2% | $46.34 (2.971%) | in range -235680..-233660, 4 ranges, HYPE 64.25 |
| Project X 0.05% ±20%, own rule | $46.90 | $0.7475 (1.661%, 76.6%/yr) | 4.227% | 194.8% | $46.34 (2.971%) | in range -237510..-233440, 1 range, HYPE 64.25 |
| Project X 0.3% ±10%, own rule | $45.95 | $1.7009 (3.780%, 174.2%/yr) | 2.102% | 96.9% | $46.36 (3.013%) | in range -235620..-233580, 4 ranges, HYPE 64.17 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.91 | $0.6111 (1.358%, 62.6%/yr) | -0.209% | -9.6% | $45.00 (0.000%) | LP fees $0.6229 + funding $0.0300 − hedge fees $0.0419 (55 trades); short 0.2471 vs LP 0.2310 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.3414 (2.981%, 137.4%/yr) | -0.108% | -5.0% | $45.00 (0.000%) | LP fees $1.4082 + funding $0.0344 − hedge fees $0.1011 (92 trades); short 0.3633 vs LP 0.3323 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0024 (0.005%, 0.2%/yr) | 0.005% | 0.2% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0398 (0.089%, 4.1%/yr) | 0.089% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0409 (0.091%, 4.2%/yr) | 0.091% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0407 (0.090%, 4.2%/yr) | 0.090% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.12% realised 24h, HyperLend 3.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
