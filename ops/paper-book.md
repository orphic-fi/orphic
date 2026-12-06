# Paper book, junior strategies

Marked 2026-12-06T05:45:57Z, 14.54 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.35 | $2.0570 (4.554%, 114.3%/yr) | -6.233% | -156.5% | $45.05 (-0.260%) | in range -237250..-235240, 10 ranges, HYPE 60.09 |
| Nest ±20%, own rule | $42.90 | $1.3740 (3.053%, 76.7%/yr) | -4.661% | -117.0% | $44.88 (-0.266%) | in range -237970..-233900, 3 ranges, HYPE 60.09 |
| Project X 0.05% ±10%, own rule | $41.84 | $4.2094 (9.354%, 234.8%/yr) | -7.012% | -176.0% | $44.73 (-0.605%) | in range -236620..-234600, 11 ranges, HYPE 59.91 |
| Project X 0.05% ±20%, own rule | $43.55 | $2.1586 (4.797%, 120.4%/yr) | -3.229% | -81.1% | $44.73 (-0.605%) | in range -237910..-233850, 3 ranges, HYPE 59.91 |
| Project X 0.3% ±10%, own rule | $43.48 | $5.5012 (12.225%, 306.9%/yr) | -3.382% | -84.9% | $44.83 (-0.367%) | in range -236520..-234480, 9 ranges, HYPE 60.08 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.7920 (3.982%, 100.0%/yr) | -1.037% | -26.0% | $45.00 (0.000%) | LP fees $1.8314 + funding $0.0649 − hedge fees $0.1043 (129 trades); short 0.2591 vs LP 0.2845 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.56 | $4.4677 (9.928%, 249.3%/yr) | -0.987% | -24.8% | $45.00 (0.000%) | LP fees $4.6354 + funding $0.0765 − hedge fees $0.2443 (195 trades); short 0.2458 vs LP 0.2946 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0066 (-0.015%, -0.4%/yr) | -0.015% | -0.4% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0986 (0.219%, 5.5%/yr) | 0.219% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0816 (0.181%, 4.6%/yr) | 0.181% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0994 (0.221%, 5.5%/yr) | 0.221% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 6.39% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
