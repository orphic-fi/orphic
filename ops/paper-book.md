# Paper book, junior strategies

Marked 2026-12-07T03:38:26Z, 15.45 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.00 | $2.0766 (4.598%, 108.6%/yr) | -7.000% | -165.4% | $45.52 (0.778%) | in range -236040..-234020, 12 ranges, HYPE 61.35 |
| Nest ±20%, own rule | $43.29 | $1.4050 (3.122%, 73.8%/yr) | -3.805% | -89.9% | $45.35 (0.773%) | in range -237970..-233900, 3 ranges, HYPE 61.35 |
| Project X 0.05% ±10%, own rule | $42.46 | $4.4369 (9.860%, 232.9%/yr) | -5.649% | -133.5% | $45.29 (0.653%) | in range -236620..-234600, 11 ranges, HYPE 61.44 |
| Project X 0.05% ±20%, own rule | $44.12 | $2.2830 (5.073%, 119.9%/yr) | -1.961% | -46.3% | $45.29 (0.653%) | in range -237910..-233850, 3 ranges, HYPE 61.44 |
| Project X 0.3% ±10%, own rule | $44.20 | $5.7998 (12.888%, 304.5%/yr) | -1.769% | -41.8% | $45.40 (0.889%) | in range -236520..-234480, 9 ranges, HYPE 61.60 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8991 (4.220%, 99.7%/yr) | -1.105% | -26.1% | $45.00 (0.000%) | LP fees $1.9416 + funding $0.0690 − hedge fees $0.1115 (141 trades); short 0.2298 vs LP 0.2480 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.7164 (10.481%, 247.6%/yr) | -1.121% | -26.5% | $45.00 (0.000%) | LP fees $4.8983 + funding $0.0803 − hedge fees $0.2622 (213 trades); short 0.1946 vs LP 0.2229 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0039 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1042 (0.232%, 5.5%/yr) | 0.232% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0864 (0.192%, 4.5%/yr) | 0.192% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.11 | $0.1051 (0.233%, 5.5%/yr) | 0.233% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.99% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
