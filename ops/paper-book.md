# Paper book, junior strategies

Marked 2026-12-01T08:58:14Z, 9.67 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.11 | $1.5006 (3.323%, 125.4%/yr) | 4.298% | 162.2% | $48.41 (7.197%) | in range -235650..-233640, 4 ranges, HYPE 69.12 |
| Nest ±20%, own rule | $48.02 | $0.8026 (1.784%, 67.3%/yr) | 6.700% | 252.9% | $48.24 (7.202%) | in range -237550..-233480, 1 range, HYPE 69.12 |
| Project X 0.05% ±10%, own rule | $47.43 | $1.8960 (4.213%, 159.0%/yr) | 5.399% | 203.7% | $48.11 (6.914%) | in range -235680..-233660, 4 ranges, HYPE 69.03 |
| Project X 0.05% ±20%, own rule | $48.12 | $0.9624 (2.139%, 80.7%/yr) | 6.939% | 261.9% | $48.11 (6.914%) | in range -237510..-233440, 1 range, HYPE 69.03 |
| Project X 0.3% ±10%, own rule | $47.84 | $2.2423 (4.983%, 188.1%/yr) | 6.310% | 238.1% | $48.18 (7.059%) | in range -235620..-233580, 4 ranges, HYPE 69.06 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7811 (1.736%, 65.5%/yr) | -0.489% | -18.5% | $45.00 (0.000%) | LP fees $0.8020 + funding $0.0350 − hedge fees $0.0559 (79 trades); short 0.1348 vs LP 0.1321 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.89 | $1.7650 (3.922%, 148.0%/yr) | -0.245% | -9.2% | $45.00 (0.000%) | LP fees $1.8513 + funding $0.0408 − hedge fees $0.1271 (118 trades); short 0.1397 vs LP 0.1321 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0009 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0491 (0.109%, 4.1%/yr) | 0.109% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0494 (0.110%, 4.1%/yr) | 0.110% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.61% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0492 (0.109%, 4.1%/yr) | 0.109% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.52% realised 24h, HyperLend 4.61% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
