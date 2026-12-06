# Paper book, junior strategies

Marked 2026-12-06T09:34:28Z, 14.70 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.39 | $2.0578 (4.556%, 113.2%/yr) | -6.142% | -152.5% | $45.25 (0.185%) | in range -237250..-235240, 10 ranges, HYPE 60.63 |
| Nest ±20%, own rule | $43.06 | $1.3778 (3.062%, 76.0%/yr) | -4.303% | -106.9% | $45.08 (0.179%) | in range -237970..-233900, 3 ranges, HYPE 60.63 |
| Project X 0.05% ±10%, own rule | $42.10 | $4.2450 (9.433%, 234.3%/yr) | -6.435% | -159.8% | $45.03 (0.073%) | in range -236620..-234600, 11 ranges, HYPE 60.74 |
| Project X 0.05% ±20%, own rule | $43.82 | $2.1821 (4.849%, 120.4%/yr) | -2.624% | -65.2% | $45.03 (0.073%) | in range -237910..-233850, 3 ranges, HYPE 60.74 |
| Project X 0.3% ±10%, own rule | $43.68 | $5.5458 (12.324%, 306.1%/yr) | -2.933% | -72.8% | $45.02 (0.054%) | in range -236520..-234480, 9 ranges, HYPE 60.59 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8116 (4.026%, 100.0%/yr) | -1.113% | -27.6% | $45.00 (0.000%) | LP fees $1.8523 + funding $0.0657 − hedge fees $0.1064 (131 trades); short 0.2709 vs LP 0.2643 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.49 | $4.5038 (10.009%, 248.6%/yr) | -1.130% | -28.1% | $45.00 (0.000%) | LP fees $4.6747 + funding $0.0774 − hedge fees $0.2483 (197 trades); short 0.2782 vs LP 0.2699 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0065 (-0.015%, -0.4%/yr) | -0.015% | -0.4% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0997 (0.221%, 5.5%/yr) | 0.221% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0824 (0.183%, 4.5%/yr) | 0.183% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 5.17% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1005 (0.223%, 5.5%/yr) | 0.223% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 6.05% realised 24h, HyperLend 5.17% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
