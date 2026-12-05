# Paper book, junior strategies

Marked 2026-12-05T12:14:11Z, 13.81 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.82 | $2.0071 (4.444%, 117.5%/yr) | -7.399% | -195.6% | $43.80 (-3.024%) | in range -236650..-234640, 9 ranges, HYPE 56.75 |
| Nest ±20%, own rule | $41.66 | $1.2926 (2.872%, 75.9%/yr) | -7.422% | -196.2% | $43.63 (-3.035%) | in range -237970..-233900, 3 ranges, HYPE 56.75 |
| Project X 0.05% ±10%, own rule | $41.42 | $3.8074 (8.461%, 223.7%/yr) | -7.946% | -210.0% | $43.59 (-3.142%) | in range -236510..-234500, 9 ranges, HYPE 56.84 |
| Project X 0.05% ±20%, own rule | $42.22 | $1.9318 (4.293%, 113.5%/yr) | -6.180% | -163.4% | $43.59 (-3.142%) | in range -237910..-233850, 3 ranges, HYPE 56.84 |
| Project X 0.3% ±10%, own rule | $41.62 | $4.9290 (10.953%, 289.5%/yr) | -7.506% | -198.4% | $43.68 (-2.937%) | in range -236520..-234480, 9 ranges, HYPE 56.97 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.65 | $1.5943 (3.543%, 93.7%/yr) | -0.769% | -20.3% | $45.00 (0.000%) | LP fees $1.6305 + funding $0.0601 − hedge fees $0.0963 (121 trades); short 0.3539 vs LP 0.3626 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.66 | $3.9765 (8.837%, 233.6%/yr) | -0.751% | -19.8% | $45.00 (0.000%) | LP fees $4.1317 + funding $0.0710 − hedge fees $0.2263 (185 trades); short 0.4433 vs LP 0.4505 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0164 (-0.037%, -1.0%/yr) | -0.037% | -1.0% | $45.00 (0.000%) | Hypercore reports 8.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0933 (0.207%, 5.5%/yr) | 0.207% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0745 (0.166%, 4.4%/yr) | 0.166% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 9.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0923 (0.205%, 5.4%/yr) | 0.205% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.21% realised 24h, HyperLend 9.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
