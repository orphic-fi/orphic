# Paper book, junior strategies

Marked 2026-12-01T07:11:31Z, 9.60 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.06 | $1.4935 (3.307%, 125.8%/yr) | 4.200% | 159.7% | $48.33 (7.014%) | in range -235650..-233640, 4 ranges, HYPE 68.90 |
| Nest ±20%, own rule | $47.98 | $0.7988 (1.775%, 67.5%/yr) | 6.620% | 251.7% | $48.16 (7.019%) | in range -237550..-233480, 1 range, HYPE 68.90 |
| Project X 0.05% ±10%, own rule | $47.39 | $1.8859 (4.191%, 159.4%/yr) | 5.305% | 201.8% | $48.03 (6.727%) | in range -235680..-233660, 4 ranges, HYPE 68.81 |
| Project X 0.05% ±20%, own rule | $48.08 | $0.9565 (2.125%, 80.8%/yr) | 6.848% | 260.4% | $48.03 (6.727%) | in range -237510..-233440, 1 range, HYPE 68.81 |
| Project X 0.3% ±10%, own rule | $47.80 | $2.2320 (4.960%, 188.6%/yr) | 6.218% | 236.5% | $48.10 (6.899%) | in range -235620..-233580, 4 ranges, HYPE 68.87 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7760 (1.725%, 65.6%/yr) | -0.497% | -18.9% | $45.00 (0.000%) | LP fees $0.7970 + funding $0.0349 − hedge fees $0.0559 (79 trades); short 0.1348 vs LP 0.1366 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.88 | $1.7564 (3.903%, 148.4%/yr) | -0.260% | -9.9% | $45.00 (0.000%) | LP fees $1.8428 + funding $0.0407 − hedge fees $0.1271 (118 trades); short 0.1397 vs LP 0.1397 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0009 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0484 (0.107%, 4.1%/yr) | 0.107% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0490 (0.109%, 4.1%/yr) | 0.109% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.60% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0488 (0.108%, 4.1%/yr) | 0.108% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.22% realised 24h, HyperLend 4.60% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
