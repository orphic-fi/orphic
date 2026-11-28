# Paper book, junior strategies

Marked 2026-11-28T21:44:23Z, 7.20 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.17 | $0.6999 (1.550%, 78.5%/yr) | -2.202% | -111.6% | $45.93 (1.702%) | in range -235650..-233640, 4 ranges, HYPE 62.47 |
| Nest ±20%, own rule | $46.08 | $0.3760 (0.835%, 42.3%/yr) | 2.400% | 121.6% | $45.76 (1.699%) | in range -237550..-233480, 1 range, HYPE 62.47 |
| Project X 0.05% ±10%, own rule | $44.91 | $1.4092 (3.132%, 158.7%/yr) | -0.209% | -10.6% | $45.63 (1.396%) | in range -235680..-233660, 4 ranges, HYPE 62.34 |
| Project X 0.05% ±20%, own rule | $46.28 | $0.6914 (1.536%, 77.9%/yr) | 2.842% | 144.0% | $45.63 (1.396%) | in range -237510..-233440, 1 range, HYPE 62.34 |
| Project X 0.3% ±10%, own rule | $45.00 | $1.5732 (3.496%, 177.1%/yr) | 0.003% | 0.1% | $45.68 (1.519%) | in range -235620..-233580, 4 ranges, HYPE 62.36 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.93 | $0.5651 (1.256%, 63.6%/yr) | -0.149% | -7.5% | $45.00 (0.000%) | LP fees $0.5762 + funding $0.0277 − hedge fees $0.0388 (50 trades); short 0.2663 vs LP 0.2739 HYPE; lowest margin 35% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.97 | $1.2394 (2.754%, 139.6%/yr) | -0.059% | -3.0% | $45.00 (0.000%) | LP fees $1.3036 + funding $0.0308 − hedge fees $0.0950 (87 trades); short 0.4057 vs LP 0.4126 HYPE; lowest margin 30% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0004 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 14.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0363 (0.081%, 4.1%/yr) | 0.081% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0375 (0.083%, 4.2%/yr) | 0.083% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.86% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0373 (0.083%, 4.2%/yr) | 0.083% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.25% realised 24h, HyperLend 3.86% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
