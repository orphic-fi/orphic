# Paper book, junior strategies

Marked 2026-12-02T21:39:38Z, 11.20 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.31 | $1.7895 (3.962%, 129.1%/yr) | 0.313% | 10.2% | $47.09 (4.269%) | in range -235470..-233450, 6 ranges, HYPE 65.57 |
| Nest ±20%, own rule | $46.17 | $0.9561 (2.125%, 69.2%/yr) | 2.597% | 84.6% | $46.92 (4.270%) | in range -235920..-231850, 2 ranges, HYPE 65.57 |
| Project X 0.05% ±10%, own rule | $45.94 | $2.1886 (4.864%, 158.5%/yr) | 2.078% | 67.7% | $46.85 (4.106%) | in range -234910..-232900, 5 ranges, HYPE 65.63 |
| Project X 0.05% ±20%, own rule | $46.21 | $1.1218 (2.493%, 81.2%/yr) | 2.690% | 87.7% | $46.85 (4.106%) | in range -235870..-231810, 2 ranges, HYPE 65.63 |
| Project X 0.3% ±10%, own rule | $46.23 | $2.6272 (5.838%, 190.3%/yr) | 2.733% | 89.1% | $46.91 (4.246%) | in range -234840..-232800, 5 ranges, HYPE 65.66 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.9065 (2.014%, 65.6%/yr) | -0.480% | -15.6% | $45.00 (0.000%) | LP fees $0.9274 + funding $0.0436 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3687 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.01 | $2.0585 (4.575%, 149.1%/yr) | 0.016% | 0.5% | $45.00 (0.000%) | LP fees $2.1524 + funding $0.0508 − hedge fees $0.1447 (135 trades); short 0.4142 vs LP 0.4505 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0015 (-0.003%, -0.1%/yr) | -0.003% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0692 (0.154%, 5.0%/yr) | 0.154% | 5.0% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0602 (0.134%, 4.4%/yr) | 0.134% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 6.20% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0679 (0.151%, 4.9%/yr) | 0.151% | 4.9% | $45.00 (0.000%) | in felix, 2 moves; Felix 12.04% realised 24h, HyperLend 6.20% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
