# Paper book, junior strategies

Marked 2026-12-05T22:24:35Z, 14.23 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.24 | $2.0547 (4.549%, 116.7%/yr) | -6.478% | -166.1% | $44.72 (-0.973%) | in range -237250..-235240, 10 ranges, HYPE 59.23 |
| Nest ±20%, own rule | $42.62 | $1.3575 (3.017%, 77.4%/yr) | -5.294% | -135.8% | $44.56 (-0.980%) | in range -237970..-233900, 3 ranges, HYPE 59.23 |
| Project X 0.05% ±10%, own rule | $41.56 | $4.0926 (9.095%, 233.3%/yr) | -7.638% | -195.9% | $44.53 (-1.044%) | in range -236620..-234600, 11 ranges, HYPE 59.38 |
| Project X 0.05% ±20%, own rule | $43.31 | $2.0965 (4.659%, 119.5%/yr) | -3.746% | -96.1% | $44.53 (-1.044%) | in range -237910..-233850, 3 ranges, HYPE 59.38 |
| Project X 0.3% ±10%, own rule | $43.15 | $5.3775 (11.950%, 306.5%/yr) | -4.114% | -105.5% | $44.61 (-0.866%) | in range -236520..-234480, 9 ranges, HYPE 59.47 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.7379 (3.862%, 99.0%/yr) | -1.021% | -26.2% | $45.00 (0.000%) | LP fees $1.7764 + funding $0.0636 − hedge fees $0.1021 (126 trades); short 0.2826 vs LP 0.2974 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.56 | $4.3615 (9.692%, 248.6%/yr) | -0.971% | -24.9% | $45.00 (0.000%) | LP fees $4.5265 + funding $0.0751 − hedge fees $0.2401 (192 trades); short 0.2996 vs LP 0.3239 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0072 (-0.016%, -0.4%/yr) | -0.016% | -0.4% | $45.00 (0.000%) | Hypercore reports 9.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0968 (0.215%, 5.5%/yr) | 0.215% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0789 (0.175%, 4.5%/yr) | 0.175% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 8.10% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0967 (0.215%, 5.5%/yr) | 0.215% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.75% realised 24h, HyperLend 8.10% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
