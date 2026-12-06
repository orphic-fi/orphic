# Paper book, junior strategies

Marked 2026-12-06T06:32:02Z, 14.57 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.28 | $2.0571 (4.555%, 114.1%/yr) | -6.381% | -159.8% | $44.78 (-0.840%) | in range -237250..-235240, 10 ranges, HYPE 59.39 |
| Nest ±20%, own rule | $42.69 | $1.3748 (3.055%, 76.5%/yr) | -5.141% | -128.8% | $44.62 (-0.847%) | in range -237970..-233900, 3 ranges, HYPE 59.39 |
| Project X 0.05% ±10%, own rule | $41.66 | $4.2211 (9.380%, 235.0%/yr) | -7.421% | -185.9% | $44.50 (-1.122%) | in range -236620..-234600, 11 ranges, HYPE 59.29 |
| Project X 0.05% ±20%, own rule | $43.35 | $2.1601 (4.800%, 120.3%/yr) | -3.674% | -92.0% | $44.50 (-1.122%) | in range -237910..-233850, 3 ranges, HYPE 59.29 |
| Project X 0.3% ±10%, own rule | $43.17 | $5.5010 (12.224%, 306.2%/yr) | -4.063% | -101.8% | $44.51 (-1.095%) | in range -236520..-234480, 9 ranges, HYPE 59.20 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.7923 (3.983%, 99.8%/yr) | -1.085% | -27.2% | $45.00 (0.000%) | LP fees $1.8328 + funding $0.0650 − hedge fees $0.1055 (130 trades); short 0.3034 vs LP 0.3002 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.4653 (9.923%, 248.6%/yr) | -1.104% | -27.7% | $45.00 (0.000%) | LP fees $4.6353 + funding $0.0767 − hedge fees $0.2467 (196 trades); short 0.3370 vs LP 0.3387 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0065 (-0.014%, -0.4%/yr) | -0.014% | -0.4% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0988 (0.220%, 5.5%/yr) | 0.220% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0818 (0.182%, 4.6%/yr) | 0.182% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0996 (0.221%, 5.5%/yr) | 0.221% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 6.32% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
