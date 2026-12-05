# Paper book, junior strategies

Marked 2026-12-05T07:54:58Z, 13.63 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.73 | $1.9705 (4.363%, 116.9%/yr) | -5.390% | -144.4% | $44.80 (-0.797%) | in range -236650..-234640, 9 ranges, HYPE 59.44 |
| Nest ±20%, own rule | $42.60 | $1.2718 (2.826%, 75.7%/yr) | -5.333% | -142.8% | $44.64 (-0.805%) | in range -237970..-233900, 3 ranges, HYPE 59.44 |
| Project X 0.05% ±10%, own rule | $42.56 | $3.6836 (8.186%, 219.2%/yr) | -5.425% | -145.3% | $44.68 (-0.709%) | in range -236510..-234500, 9 ranges, HYPE 59.79 |
| Project X 0.05% ±20%, own rule | $43.23 | $1.8818 (4.182%, 112.0%/yr) | -3.932% | -105.3% | $44.68 (-0.709%) | in range -237910..-233850, 3 ranges, HYPE 59.79 |
| Project X 0.3% ±10%, own rule | $42.64 | $4.7529 (10.562%, 282.9%/yr) | -5.238% | -140.3% | $44.74 (-0.585%) | in range -236520..-234480, 9 ranges, HYPE 59.81 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.62 | $1.5504 (3.445%, 92.3%/yr) | -0.833% | -22.3% | $45.00 (0.000%) | LP fees $1.5863 + funding $0.0589 − hedge fees $0.0948 (119 trades); short 0.2973 vs LP 0.2855 HYPE; lowest margin 33% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.57 | $3.8243 (8.498%, 227.6%/yr) | -0.956% | -25.6% | $45.00 (0.000%) | LP fees $3.9767 + funding $0.0698 − hedge fees $0.2221 (181 trades); short 0.3197 vs LP 0.3021 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0186 (-0.041%, -1.1%/yr) | -0.041% | -1.1% | $45.00 (0.000%) | Hypercore reports 8.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0916 (0.203%, 5.4%/yr) | 0.203% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0725 (0.161%, 4.3%/yr) | 0.161% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.44% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0903 (0.201%, 5.4%/yr) | 0.201% | 5.4% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.73% realised 24h, HyperLend 5.44% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
