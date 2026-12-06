# Paper book, junior strategies

Marked 2026-12-06T08:18:33Z, 14.64 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.36 | $2.0576 (4.556%, 113.6%/yr) | -6.214% | -154.9% | $45.06 (-0.232%) | in range -237250..-235240, 10 ranges, HYPE 60.13 |
| Nest ±20%, own rule | $42.92 | $1.3769 (3.060%, 76.3%/yr) | -4.632% | -115.4% | $44.89 (-0.238%) | in range -237970..-233900, 3 ranges, HYPE 60.13 |
| Project X 0.05% ±10%, own rule | $41.91 | $4.2373 (9.416%, 234.7%/yr) | -6.866% | -171.1% | $44.78 (-0.498%) | in range -236620..-234600, 11 ranges, HYPE 60.04 |
| Project X 0.05% ±20%, own rule | $43.60 | $2.1734 (4.830%, 120.4%/yr) | -3.106% | -77.4% | $44.78 (-0.498%) | in range -237910..-233850, 3 ranges, HYPE 60.04 |
| Project X 0.3% ±10%, own rule | $43.55 | $5.5346 (12.299%, 306.6%/yr) | -3.223% | -80.3% | $44.88 (-0.269%) | in range -236520..-234480, 9 ranges, HYPE 60.19 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.8037 (4.008%, 99.9%/yr) | -1.123% | -28.0% | $45.00 (0.000%) | LP fees $1.8446 + funding $0.0655 − hedge fees $0.1064 (131 trades); short 0.2709 vs LP 0.2813 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.49 | $4.4937 (9.986%, 248.9%/yr) | -1.144% | -28.5% | $45.00 (0.000%) | LP fees $4.6648 + funding $0.0772 − hedge fees $0.2483 (197 trades); short 0.2782 vs LP 0.2890 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0063 (-0.014%, -0.3%/yr) | -0.014% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0993 (0.221%, 5.5%/yr) | 0.221% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0821 (0.182%, 4.5%/yr) | 0.182% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.94% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1001 (0.223%, 5.5%/yr) | 0.223% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 6.15% realised 24h, HyperLend 3.94% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
