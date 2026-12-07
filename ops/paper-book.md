# Paper book, junior strategies

Marked 2026-12-07T04:24:33Z, 15.48 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.05 | $2.0768 (4.598%, 108.4%/yr) | -6.889% | -162.4% | $45.56 (0.883%) | in range -236040..-234020, 12 ranges, HYPE 61.48 |
| Nest ±20%, own rule | $43.32 | $1.4057 (3.124%, 73.6%/yr) | -3.729% | -87.9% | $45.40 (0.878%) | in range -237970..-233900, 3 ranges, HYPE 61.48 |
| Project X 0.05% ±10%, own rule | $42.50 | $4.4430 (9.873%, 232.8%/yr) | -5.556% | -131.0% | $45.36 (0.796%) | in range -236620..-234600, 11 ranges, HYPE 61.61 |
| Project X 0.05% ±20%, own rule | $44.17 | $2.2872 (5.083%, 119.8%/yr) | -1.848% | -43.6% | $45.36 (0.796%) | in range -237910..-233850, 3 ranges, HYPE 61.61 |
| Project X 0.3% ±10%, own rule | $44.20 | $5.8006 (12.890%, 303.9%/yr) | -1.784% | -42.1% | $45.39 (0.862%) | in range -236520..-234480, 9 ranges, HYPE 61.56 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.9027 (4.228%, 99.7%/yr) | -1.092% | -25.8% | $45.00 (0.000%) | LP fees $1.9454 + funding $0.0691 − hedge fees $0.1118 (142 trades); short 0.2425 vs LP 0.2439 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.7165 (10.481%, 247.1%/yr) | -1.117% | -26.3% | $45.00 (0.000%) | LP fees $4.8990 + funding $0.0804 − hedge fees $0.2629 (214 trades); short 0.2208 vs LP 0.2244 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0038 (-0.008%, -0.2%/yr) | -0.008% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1045 (0.232%, 5.5%/yr) | 0.232% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0865 (0.192%, 4.5%/yr) | 0.192% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1053 (0.234%, 5.5%/yr) | 0.234% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.99% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
