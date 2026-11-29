# Paper book, junior strategies

Marked 2026-11-29T00:51:36Z, 7.33 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.23 | $0.7302 (1.617%, 80.5%/yr) | -2.068% | -102.9% | $45.96 (1.753%) | in range -235650..-233640, 4 ranges, HYPE 62.53 |
| Nest ±20%, own rule | $46.12 | $0.3921 (0.871%, 43.4%/yr) | 2.479% | 123.4% | $45.79 (1.750%) | in range -237550..-233480, 1 range, HYPE 62.53 |
| Project X 0.05% ±10%, own rule | $44.97 | $1.4191 (3.153%, 156.9%/yr) | -0.063% | -3.1% | $45.67 (1.492%) | in range -235680..-233660, 4 ranges, HYPE 62.46 |
| Project X 0.05% ±20%, own rule | $46.32 | $0.6968 (1.548%, 77.1%/yr) | 2.937% | 146.2% | $45.67 (1.492%) | in range -237510..-233440, 1 range, HYPE 62.46 |
| Project X 0.3% ±10%, own rule | $45.14 | $1.5823 (3.516%, 175.0%/yr) | 0.308% | 15.3% | $45.78 (1.734%) | in range -235620..-233580, 4 ranges, HYPE 62.62 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.94 | $0.5698 (1.266%, 63.0%/yr) | -0.138% | -6.9% | $45.00 (0.000%) | LP fees $0.5807 + funding $0.0279 − hedge fees $0.0388 (50 trades); short 0.2663 vs LP 0.2712 HYPE; lowest margin 35% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.98 | $1.2471 (2.771%, 137.9%/yr) | -0.043% | -2.1% | $45.00 (0.000%) | LP fees $1.3110 + funding $0.0311 − hedge fees $0.0950 (87 trades); short 0.4057 vs LP 0.4008 HYPE; lowest margin 30% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0003 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 13.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0369 (0.082%, 4.1%/yr) | 0.082% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0381 (0.085%, 4.2%/yr) | 0.085% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0379 (0.084%, 4.2%/yr) | 0.084% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.22% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
