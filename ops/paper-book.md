# Paper book, junior strategies

Marked 2026-12-01T05:09:34Z, 9.51 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.10 | $1.4832 (3.284%, 126.0%/yr) | 4.293% | 164.7% | $48.45 (7.277%) | in range -235650..-233640, 4 ranges, HYPE 69.21 |
| Nest ±20%, own rule | $48.02 | $0.7933 (1.763%, 67.6%/yr) | 6.710% | 257.5% | $48.28 (7.282%) | in range -237550..-233480, 1 range, HYPE 69.21 |
| Project X 0.05% ±10%, own rule | $47.42 | $1.8752 (4.167%, 159.9%/yr) | 5.369% | 206.0% | $48.13 (6.959%) | in range -235680..-233660, 4 ranges, HYPE 69.09 |
| Project X 0.05% ±20%, own rule | $48.12 | $0.9524 (2.116%, 81.2%/yr) | 6.936% | 266.1% | $48.13 (6.959%) | in range -237510..-233440, 1 range, HYPE 69.09 |
| Project X 0.3% ±10%, own rule | $47.85 | $2.2246 (4.944%, 189.7%/yr) | 6.337% | 243.1% | $48.25 (7.225%) | in range -235620..-233580, 4 ranges, HYPE 69.26 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7733 (1.718%, 65.9%/yr) | -0.488% | -18.7% | $45.00 (0.000%) | LP fees $0.7937 + funding $0.0347 − hedge fees $0.0551 (77 trades); short 0.1331 vs LP 0.1310 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.88 | $1.7508 (3.891%, 149.3%/yr) | -0.268% | -10.3% | $45.00 (0.000%) | LP fees $1.8368 + funding $0.0404 − hedge fees $0.1265 (117 trades); short 0.1214 vs LP 0.1241 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0003 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0474 (0.105%, 4.0%/yr) | 0.105% | 4.0% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0486 (0.108%, 4.1%/yr) | 0.108% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0484 (0.108%, 4.1%/yr) | 0.108% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.81% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
