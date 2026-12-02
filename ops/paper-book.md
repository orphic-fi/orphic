# Paper book, junior strategies

Marked 2026-12-02T04:10:08Z, 10.47 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.74 | $1.6717 (3.701%, 129.0%/yr) | 1.282% | 44.7% | $47.45 (5.056%) | in range -234850..-232840, 5 ranges, HYPE 66.53 |
| Nest ±20%, own rule | $46.54 | $0.8930 (1.984%, 69.2%/yr) | 3.430% | 119.5% | $47.28 (5.057%) | in range -235920..-231850, 2 ranges, HYPE 66.53 |
| Project X 0.05% ±10%, own rule | $46.37 | $2.0838 (4.631%, 161.4%/yr) | 3.037% | 105.9% | $47.23 (4.949%) | in range -234910..-232900, 5 ranges, HYPE 66.65 |
| Project X 0.05% ±20%, own rule | $46.64 | $1.0704 (2.379%, 82.9%/yr) | 3.634% | 126.7% | $47.23 (4.949%) | in range -235870..-231810, 2 ranges, HYPE 66.65 |
| Project X 0.3% ±10%, own rule | $46.54 | $2.4778 (5.506%, 191.9%/yr) | 3.424% | 119.3% | $47.22 (4.933%) | in range -234840..-232800, 5 ranges, HYPE 66.49 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8627 (1.917%, 66.8%/yr) | -0.552% | -19.3% | $45.00 (0.000%) | LP fees $0.8878 + funding $0.0394 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3486 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.98 | $1.9428 (4.317%, 150.5%/yr) | -0.050% | -1.7% | $45.00 (0.000%) | LP fees $2.0360 + funding $0.0459 − hedge fees $0.1391 (129 trades); short 0.4011 vs LP 0.4161 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0002 (0.000%, 0.0%/yr) | 0.000% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0577 (0.128%, 4.5%/yr) | 0.128% | 4.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0548 (0.122%, 4.2%/yr) | 0.122% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 4.57% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0565 (0.126%, 4.4%/yr) | 0.126% | 4.4% | $45.00 (0.000%) | in felix, 2 moves; Felix 8.50% realised 24h, HyperLend 4.57% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
