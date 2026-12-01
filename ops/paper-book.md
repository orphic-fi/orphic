# Paper book, junior strategies

Marked 2026-12-01T23:01:05Z, 10.26 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.38 | $1.6439 (3.640%, 129.5%/yr) | 2.683% | 95.5% | $47.95 (6.168%) | in range -234850..-232840, 5 ranges, HYPE 67.87 |
| Nest ±20%, own rule | $47.11 | $0.8783 (1.952%, 69.5%/yr) | 4.688% | 166.8% | $47.78 (6.172%) | in range -235920..-231850, 2 ranges, HYPE 67.87 |
| Project X 0.05% ±10%, own rule | $46.89 | $2.0588 (4.575%, 162.8%/yr) | 4.207% | 149.7% | $47.66 (5.919%) | in range -234910..-232900, 5 ranges, HYPE 67.83 |
| Project X 0.05% ±20%, own rule | $47.14 | $1.0579 (2.351%, 83.7%/yr) | 4.751% | 169.0% | $47.66 (5.919%) | in range -235870..-231810, 2 ranges, HYPE 67.83 |
| Project X 0.3% ±10%, own rule | $47.12 | $2.4544 (5.454%, 194.1%/yr) | 4.706% | 167.5% | $47.66 (5.920%) | in range -234840..-232800, 5 ranges, HYPE 67.69 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8523 (1.894%, 67.4%/yr) | -0.557% | -19.8% | $45.00 (0.000%) | LP fees $0.8782 + funding $0.0380 − hedge fees $0.0639 (87 trades); short 0.3289 vs LP 0.3262 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.97 | $1.9239 (4.275%, 152.1%/yr) | -0.068% | -2.4% | $45.00 (0.000%) | LP fees $2.0178 + funding $0.0443 − hedge fees $0.1382 (128 trades); short 0.3736 vs LP 0.3688 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0003 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0550 (0.122%, 4.4%/yr) | 0.122% | 4.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0537 (0.119%, 4.2%/yr) | 0.119% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0538 (0.120%, 4.3%/yr) | 0.120% | 4.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 7.14% realised 24h, HyperLend 3.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
