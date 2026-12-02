# Paper book, junior strategies

Marked 2026-12-02T14:37:59Z, 10.91 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.79 | $1.7384 (3.849%, 128.8%/yr) | 1.394% | 46.7% | $47.43 (5.027%) | in range -234850..-232840, 5 ranges, HYPE 66.49 |
| Nest ±20%, own rule | $46.56 | $0.9282 (2.063%, 69.0%/yr) | 3.473% | 116.2% | $47.26 (5.029%) | in range -235920..-231850, 2 ranges, HYPE 66.49 |
| Project X 0.05% ±10%, own rule | $46.39 | $2.1335 (4.741%, 158.7%/yr) | 3.098% | 103.7% | $47.21 (4.912%) | in range -234910..-232900, 5 ranges, HYPE 66.61 |
| Project X 0.05% ±20%, own rule | $46.64 | $1.0947 (2.433%, 81.4%/yr) | 3.642% | 121.9% | $47.21 (4.912%) | in range -235870..-231810, 2 ranges, HYPE 66.61 |
| Project X 0.3% ±10%, own rule | $46.72 | $2.5458 (5.657%, 189.3%/yr) | 3.831% | 128.2% | $47.30 (5.113%) | in range -234840..-232800, 5 ranges, HYPE 66.71 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.77 | $0.8836 (1.964%, 65.7%/yr) | -0.506% | -16.9% | $45.00 (0.000%) | LP fees $0.9065 + funding $0.0416 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3496 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.01 | $1.9967 (4.437%, 148.5%/yr) | 0.029% | 1.0% | $45.00 (0.000%) | LP fees $2.0890 + funding $0.0484 − hedge fees $0.1408 (131 trades); short 0.4005 vs LP 0.4078 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0005 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0642 (0.143%, 4.8%/yr) | 0.143% | 4.8% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0576 (0.128%, 4.3%/yr) | 0.128% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 6.32% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0629 (0.140%, 4.7%/yr) | 0.140% | 4.7% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.24% realised 24h, HyperLend 6.32% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
