# Paper book, junior strategies

Marked 2026-12-05T09:41:14Z, 13.70 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.23 | $1.9774 (4.378%, 116.6%/yr) | -6.490% | -172.9% | $44.21 (-2.102%) | in range -236650..-234640, 9 ranges, HYPE 57.86 |
| Nest ±20%, own rule | $42.07 | $1.2757 (2.835%, 75.5%/yr) | -6.518% | -173.6% | $44.05 (-2.112%) | in range -237970..-233900, 3 ranges, HYPE 57.86 |
| Project X 0.05% ±10%, own rule | $41.94 | $3.7072 (8.238%, 219.5%/yr) | -6.805% | -181.3% | $44.06 (-2.079%) | in range -236510..-234500, 9 ranges, HYPE 58.13 |
| Project X 0.05% ±20%, own rule | $42.67 | $1.8873 (4.194%, 111.7%/yr) | -5.178% | -137.9% | $44.06 (-2.079%) | in range -237910..-233850, 3 ranges, HYPE 58.13 |
| Project X 0.3% ±10%, own rule | $42.01 | $4.7764 (10.614%, 282.8%/yr) | -6.634% | -176.7% | $44.11 (-1.979%) | in range -236520..-234480, 9 ranges, HYPE 58.12 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.62 | $1.5557 (3.457%, 92.1%/yr) | -0.839% | -22.3% | $45.00 (0.000%) | LP fees $1.5911 + funding $0.0594 − hedge fees $0.0948 (119 trades); short 0.2973 vs LP 0.3280 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.55 | $3.8445 (8.543%, 227.6%/yr) | -0.996% | -26.5% | $45.00 (0.000%) | LP fees $3.9974 + funding $0.0702 − hedge fees $0.2231 (183 trades); short 0.3221 vs LP 0.3881 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0188 (-0.042%, -1.1%/yr) | -0.042% | -1.1% | $45.00 (0.000%) | Hypercore reports 8.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0922 (0.205%, 5.5%/yr) | 0.205% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0732 (0.163%, 4.3%/yr) | 0.163% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 10.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0910 (0.202%, 5.4%/yr) | 0.202% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 6.87% realised 24h, HyperLend 10.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
