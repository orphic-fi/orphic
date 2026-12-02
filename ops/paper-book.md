# Paper book, junior strategies

Marked 2026-12-02T21:24:19Z, 11.19 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.60 | $1.7895 (3.962%, 129.2%/yr) | 0.974% | 31.8% | $47.27 (4.664%) | in range -235470..-233450, 6 ranges, HYPE 66.05 |
| Nest ±20%, own rule | $46.39 | $0.9556 (2.124%, 69.3%/yr) | 3.091% | 100.8% | $47.10 (4.665%) | in range -235920..-231850, 2 ranges, HYPE 66.05 |
| Project X 0.05% ±10%, own rule | $46.15 | $2.1865 (4.859%, 158.5%/yr) | 2.550% | 83.2% | $46.99 (4.433%) | in range -234910..-232900, 5 ranges, HYPE 66.03 |
| Project X 0.05% ±20%, own rule | $46.40 | $1.1207 (2.490%, 81.2%/yr) | 3.106% | 101.3% | $46.99 (4.433%) | in range -235870..-231810, 2 ranges, HYPE 66.03 |
| Project X 0.3% ±10%, own rule | $46.52 | $2.6233 (5.830%, 190.2%/yr) | 3.387% | 110.5% | $47.11 (4.684%) | in range -234840..-232800, 5 ranges, HYPE 66.19 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.79 | $0.9057 (2.013%, 65.7%/yr) | -0.467% | -15.2% | $45.00 (0.000%) | LP fees $0.9265 + funding $0.0436 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3609 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.02 | $2.0555 (4.568%, 149.0%/yr) | 0.036% | 1.2% | $45.00 (0.000%) | LP fees $2.1494 + funding $0.0508 − hedge fees $0.1447 (135 trades); short 0.4142 vs LP 0.4290 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0015 (-0.003%, -0.1%/yr) | -0.003% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0690 (0.153%, 5.0%/yr) | 0.153% | 5.0% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0601 (0.134%, 4.4%/yr) | 0.134% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 6.22% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0678 (0.151%, 4.9%/yr) | 0.151% | 4.9% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.94% realised 24h, HyperLend 6.22% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
