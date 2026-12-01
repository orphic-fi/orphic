# Paper book, junior strategies

Marked 2026-12-01T14:51:32Z, 9.92 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.33 | $1.5630 (3.461%, 127.4%/yr) | 4.803% | 176.8% | $48.93 (8.330%) | in range -234850..-232840, 5 ranges, HYPE 70.49 |
| Nest ±20%, own rule | $48.07 | $0.8356 (1.857%, 68.3%/yr) | 6.825% | 251.2% | $48.75 (8.337%) | in range -235920..-231850, 2 ranges, HYPE 70.49 |
| Project X 0.05% ±10%, own rule | $47.85 | $1.9890 (4.420%, 162.7%/yr) | 6.327% | 232.9% | $48.68 (8.185%) | in range -234910..-232900, 5 ranges, HYPE 70.58 |
| Project X 0.05% ±20%, own rule | $48.18 | $1.0234 (2.274%, 83.7%/yr) | 7.061% | 259.9% | $48.68 (8.185%) | in range -235870..-231810, 2 ranges, HYPE 70.58 |
| Project X 0.3% ±10%, own rule | $48.21 | $2.3782 (5.285%, 194.5%/yr) | 7.137% | 262.7% | $48.75 (8.334%) | in range -234840..-232800, 5 ranges, HYPE 70.61 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.76 | $0.8255 (1.834%, 67.5%/yr) | -0.537% | -19.8% | $45.00 (0.000%) | LP fees $0.8516 + funding $0.0357 − hedge fees $0.0618 (84 trades); short 0.2610 vs LP 0.2762 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.93 | $1.8659 (4.146%, 152.6%/yr) | -0.147% | -5.4% | $45.00 (0.000%) | LP fees $1.9584 + funding $0.0418 − hedge fees $0.1343 (123 trades); short 0.2988 vs LP 0.2583 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0001 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0516 (0.115%, 4.2%/yr) | 0.115% | 4.2% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0511 (0.114%, 4.2%/yr) | 0.114% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 7.62% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0509 (0.113%, 4.2%/yr) | 0.113% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 5.65% realised 24h, HyperLend 7.62% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
