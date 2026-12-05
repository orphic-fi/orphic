# Paper book, junior strategies

Marked 2026-12-05T09:56:34Z, 13.71 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.32 | $1.9787 (4.381%, 116.6%/yr) | -6.289% | -167.4% | $44.31 (-1.896%) | in range -236650..-234640, 9 ranges, HYPE 58.11 |
| Nest ±20%, own rule | $42.16 | $1.2765 (2.837%, 75.5%/yr) | -6.317% | -168.2% | $44.14 (-1.905%) | in range -237970..-233900, 3 ranges, HYPE 58.11 |
| Project X 0.05% ±10%, own rule | $42.02 | $3.7105 (8.245%, 219.5%/yr) | -6.631% | -176.5% | $44.13 (-1.936%) | in range -236510..-234500, 9 ranges, HYPE 58.30 |
| Project X 0.05% ±20%, own rule | $42.74 | $1.8895 (4.199%, 111.8%/yr) | -5.033% | -134.0% | $44.13 (-1.936%) | in range -237910..-233850, 3 ranges, HYPE 58.30 |
| Project X 0.3% ±10%, own rule | $42.05 | $4.7779 (10.618%, 282.6%/yr) | -6.552% | -174.4% | $44.14 (-1.911%) | in range -236520..-234480, 9 ranges, HYPE 58.21 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.63 | $1.5577 (3.462%, 92.1%/yr) | -0.825% | -22.0% | $45.00 (0.000%) | LP fees $1.5931 + funding $0.0594 − hedge fees $0.0948 (119 trades); short 0.2973 vs LP 0.3235 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.56 | $3.8458 (8.546%, 227.5%/yr) | -0.982% | -26.1% | $45.00 (0.000%) | LP fees $3.9987 + funding $0.0702 − hedge fees $0.2231 (183 trades); short 0.3221 vs LP 0.3839 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0189 (-0.042%, -1.1%/yr) | -0.042% | -1.1% | $45.00 (0.000%) | Hypercore reports 8.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0924 (0.205%, 5.5%/yr) | 0.205% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0734 (0.163%, 4.3%/yr) | 0.163% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 10.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0912 (0.203%, 5.4%/yr) | 0.203% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 6.93% realised 24h, HyperLend 10.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
