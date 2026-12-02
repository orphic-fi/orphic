# Paper book, junior strategies

Marked 2026-12-02T21:09:01Z, 11.18 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.69 | $1.7895 (3.962%, 129.4%/yr) | 1.154% | 37.7% | $47.32 (4.772%) | in range -235470..-233450, 6 ranges, HYPE 66.18 |
| Nest ±20%, own rule | $46.45 | $0.9552 (2.123%, 69.3%/yr) | 3.223% | 105.2% | $47.15 (4.773%) | in range -235920..-231850, 2 ranges, HYPE 66.18 |
| Project X 0.05% ±10%, own rule | $46.23 | $2.1858 (4.857%, 158.6%/yr) | 2.737% | 89.4% | $47.05 (4.566%) | in range -234910..-232900, 5 ranges, HYPE 66.19 |
| Project X 0.05% ±20%, own rule | $46.47 | $1.1203 (2.490%, 81.3%/yr) | 3.272% | 106.8% | $47.05 (4.566%) | in range -235870..-231810, 2 ranges, HYPE 66.19 |
| Project X 0.3% ±10%, own rule | $46.55 | $2.6230 (5.829%, 190.3%/yr) | 3.440% | 112.3% | $47.12 (4.721%) | in range -234840..-232800, 5 ranges, HYPE 66.23 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.79 | $0.9054 (2.012%, 65.7%/yr) | -0.463% | -15.1% | $45.00 (0.000%) | LP fees $0.9262 + funding $0.0436 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3578 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.02 | $2.0552 (4.567%, 149.1%/yr) | 0.037% | 1.2% | $45.00 (0.000%) | LP fees $2.1491 + funding $0.0508 − hedge fees $0.1447 (135 trades); short 0.4142 vs LP 0.4272 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0017 (-0.004%, -0.1%/yr) | -0.004% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0689 (0.153%, 5.0%/yr) | 0.153% | 5.0% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0600 (0.133%, 4.4%/yr) | 0.133% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 6.22% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0676 (0.150%, 4.9%/yr) | 0.150% | 4.9% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.90% realised 24h, HyperLend 6.22% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
