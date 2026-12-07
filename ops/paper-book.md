# Paper book, junior strategies

Marked 2026-12-07T15:12:33Z, 15.93 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.55 | $2.0813 (4.608%, 105.6%/yr) | -8.008% | -183.5% | $45.08 (-0.184%) | in range -236040..-234020, 12 ranges, HYPE 60.18 |
| Nest ±20%, own rule | $42.98 | $1.4207 (3.157%, 72.3%/yr) | -4.496% | -103.0% | $44.91 (-0.191%) | in range -237970..-233900, 3 ranges, HYPE 60.18 |
| Project X 0.05% ±10%, own rule | $42.30 | $4.5869 (10.193%, 233.5%/yr) | -6.008% | -137.6% | $44.82 (-0.393%) | in range -236620..-234600, 11 ranges, HYPE 60.17 |
| Project X 0.05% ±20%, own rule | $43.82 | $2.3491 (5.220%, 119.6%/yr) | -2.628% | -60.2% | $44.82 (-0.393%) | in range -237910..-233850, 3 ranges, HYPE 60.17 |
| Project X 0.3% ±10%, own rule | $43.93 | $5.9294 (13.176%, 301.9%/yr) | -2.385% | -54.6% | $44.86 (-0.315%) | in range -236520..-234480, 9 ranges, HYPE 60.14 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.45 | $1.9532 (4.340%, 99.4%/yr) | -1.215% | -27.8% | $45.00 (0.000%) | LP fees $2.0002 + funding $0.0690 − hedge fees $0.1160 (149 trades); short 0.3194 vs LP 0.2794 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.40 | $4.8198 (10.711%, 245.4%/yr) | -1.337% | -30.6% | $45.00 (0.000%) | LP fees $5.0123 + funding $0.0804 − hedge fees $0.2729 (224 trades); short 0.3438 vs LP 0.2946 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0041 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.11 | $0.1073 (0.238%, 5.5%/yr) | 0.238% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0888 (0.197%, 4.5%/yr) | 0.197% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.44% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1082 (0.241%, 5.5%/yr) | 0.241% | 5.5% | $45.00 (0.000%) | in hyperlend, 7 moves; Felix 5.03% realised 24h, HyperLend 7.44% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
