# Paper book, junior strategies

Marked 2026-12-06T13:08:34Z, 14.85 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.47 | $2.0591 (4.559%, 112.1%/yr) | -5.972% | -146.8% | $46.04 (1.943%) | in range -235970..-233960, 11 ranges, HYPE 62.76 |
| Nest ±20%, own rule | $43.61 | $1.3847 (3.077%, 75.7%/yr) | -3.080% | -75.7% | $45.87 (1.940%) | in range -237970..-233900, 3 ranges, HYPE 62.76 |
| Project X 0.05% ±10%, own rule | $42.55 | $4.2930 (9.540%, 234.6%/yr) | -5.437% | -133.7% | $45.80 (1.785%) | in range -236620..-234600, 11 ranges, HYPE 62.81 |
| Project X 0.05% ±20%, own rule | $44.40 | $2.2206 (4.935%, 121.3%/yr) | -1.327% | -32.6% | $45.80 (1.785%) | in range -237910..-233850, 3 ranges, HYPE 62.81 |
| Project X 0.3% ±10%, own rule | $44.32 | $5.6328 (12.517%, 307.8%/yr) | -1.519% | -37.3% | $45.91 (2.028%) | in range -236520..-234480, 9 ranges, HYPE 62.97 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.8444 (4.099%, 100.8%/yr) | -1.141% | -28.1% | $45.00 (0.000%) | LP fees $1.8863 + funding $0.0665 − hedge fees $0.1084 (135 trades); short 0.2251 vs LP 0.2151 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.48 | $4.5772 (10.172%, 250.1%/yr) | -1.154% | -28.4% | $45.00 (0.000%) | LP fees $4.7513 + funding $0.0781 − hedge fees $0.2521 (201 trades); short 0.1775 vs LP 0.1570 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0043 (-0.010%, -0.2%/yr) | -0.010% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1006 (0.224%, 5.5%/yr) | 0.224% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0833 (0.185%, 4.6%/yr) | 0.185% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 5.80% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1014 (0.225%, 5.5%/yr) | 0.225% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.61% realised 24h, HyperLend 5.80% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
