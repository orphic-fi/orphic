# Paper book, junior strategies

Marked 2026-12-04T21:54:30Z, 13.21 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.64 | $1.9047 (4.217%, 116.5%/yr) | -3.364% | -93.0% | $45.73 (1.251%) | in range -236260..-234240, 8 ranges, HYPE 61.92 |
| Nest ±20%, own rule | $43.21 | $1.1841 (2.631%, 72.7%/yr) | -3.969% | -109.7% | $45.56 (1.247%) | in range -237970..-233900, 3 ranges, HYPE 61.92 |
| Project X 0.05% ±10%, own rule | $43.51 | $3.2913 (7.314%, 202.1%/yr) | -3.314% | -91.6% | $45.54 (1.200%) | in range -235650..-233630, 8 ranges, HYPE 62.10 |
| Project X 0.05% ±20%, own rule | $43.70 | $1.6913 (3.759%, 103.8%/yr) | -2.888% | -79.8% | $45.54 (1.200%) | in range -237910..-233850, 3 ranges, HYPE 62.10 |
| Project X 0.3% ±10%, own rule | $43.33 | $4.0986 (9.108%, 251.6%/yr) | -3.716% | -102.7% | $45.58 (1.292%) | in range -235620..-233520, 8 ranges, HYPE 62.08 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.3803 (3.067%, 84.7%/yr) | -1.025% | -28.3% | $45.00 (0.000%) | LP fees $1.4175 + funding $0.0533 − hedge fees $0.0905 (114 trades); short 0.2000 vs LP 0.2279 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.40 | $3.2586 (7.241%, 200.1%/yr) | -1.335% | -36.9% | $45.00 (0.000%) | LP fees $3.4020 + funding $0.0634 − hedge fees $0.2068 (171 trades); short 0.3709 vs LP 0.4253 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0193 (0.043%, 1.2%/yr) | 0.043% | 1.2% | $45.00 (0.000%) | Hypercore reports 12.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0871 (0.193%, 5.3%/yr) | 0.193% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0702 (0.156%, 4.3%/yr) | 0.156% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.13% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0858 (0.191%, 5.3%/yr) | 0.191% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.74% realised 24h, HyperLend 4.13% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
