# Paper book, junior strategies

Marked 2026-12-06T07:32:32Z, 14.61 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.37 | $2.0575 (4.556%, 113.8%/yr) | -6.179% | -154.4% | $45.15 (-0.030%) | in range -237250..-235240, 10 ranges, HYPE 60.37 |
| Nest ±20%, own rule | $42.99 | $1.3764 (3.059%, 76.4%/yr) | -4.473% | -111.7% | $44.98 (-0.036%) | in range -237970..-233900, 3 ranges, HYPE 60.37 |
| Project X 0.05% ±10%, own rule | $42.01 | $4.2320 (9.405%, 234.9%/yr) | -6.652% | -166.2% | $44.91 (-0.198%) | in range -236620..-234600, 11 ranges, HYPE 60.41 |
| Project X 0.05% ±20%, own rule | $43.71 | $2.1734 (4.830%, 120.6%/yr) | -2.859% | -71.4% | $44.91 (-0.198%) | in range -237910..-233850, 3 ranges, HYPE 60.41 |
| Project X 0.3% ±10%, own rule | $43.56 | $5.5293 (12.287%, 306.9%/yr) | -3.191% | -79.7% | $44.90 (-0.217%) | in range -236520..-234480, 9 ranges, HYPE 60.26 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8043 (4.010%, 100.2%/yr) | -1.118% | -27.9% | $45.00 (0.000%) | LP fees $1.8445 + funding $0.0653 − hedge fees $0.1055 (130 trades); short 0.3034 vs LP 0.2723 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.49 | $4.4904 (9.979%, 249.3%/yr) | -1.131% | -28.3% | $45.00 (0.000%) | LP fees $4.6601 + funding $0.0770 − hedge fees $0.2467 (196 trades); short 0.3370 vs LP 0.2859 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0063 (-0.014%, -0.3%/yr) | -0.014% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0991 (0.220%, 5.5%/yr) | 0.220% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0820 (0.182%, 4.5%/yr) | 0.182% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0999 (0.222%, 5.5%/yr) | 0.222% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 6.22% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
