# Paper book, junior strategies

Marked 2026-12-02T07:08:26Z, 10.60 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.72 | $1.6986 (3.761%, 129.6%/yr) | 1.220% | 42.0% | $47.41 (4.968%) | in range -234850..-232840, 5 ranges, HYPE 66.42 |
| Nest ±20%, own rule | $46.51 | $0.9072 (2.016%, 69.4%/yr) | 3.356% | 115.6% | $47.24 (4.970%) | in range -235920..-231850, 2 ranges, HYPE 66.42 |
| Project X 0.05% ±10%, own rule | $46.37 | $2.0980 (4.662%, 160.6%/yr) | 3.039% | 104.7% | $47.22 (4.927%) | in range -234910..-232900, 5 ranges, HYPE 66.62 |
| Project X 0.05% ±20%, own rule | $46.63 | $1.0773 (2.394%, 82.5%/yr) | 3.622% | 124.8% | $47.22 (4.927%) | in range -235870..-231810, 2 ranges, HYPE 66.62 |
| Project X 0.3% ±10%, own rule | $46.70 | $2.4942 (5.543%, 190.9%/yr) | 3.775% | 130.0% | $47.32 (5.155%) | in range -234840..-232800, 5 ranges, HYPE 66.76 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.76 | $0.8689 (1.931%, 66.5%/yr) | -0.539% | -18.6% | $45.00 (0.000%) | LP fees $0.8931 + funding $0.0402 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3491 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.99 | $1.9566 (4.348%, 149.8%/yr) | -0.014% | -0.5% | $45.00 (0.000%) | LP fees $2.0488 + funding $0.0469 − hedge fees $0.1391 (129 trades); short 0.4011 vs LP 0.4055 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0001 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0602 (0.134%, 4.6%/yr) | 0.134% | 4.6% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0555 (0.123%, 4.2%/yr) | 0.123% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.73% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0590 (0.131%, 4.5%/yr) | 0.131% | 4.5% | $45.00 (0.000%) | in felix, 2 moves; Felix 9.66% realised 24h, HyperLend 5.73% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
