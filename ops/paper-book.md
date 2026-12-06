# Paper book, junior strategies

Marked 2026-12-06T13:54:40Z, 14.88 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.20 | $2.0618 (4.565%, 112.0%/yr) | -6.563% | -161.0% | $45.76 (1.321%) | in range -235970..-233960, 11 ranges, HYPE 62.01 |
| Nest ±20%, own rule | $43.44 | $1.3862 (3.080%, 75.6%/yr) | -3.473% | -85.2% | $45.59 (1.317%) | in range -237970..-233900, 3 ranges, HYPE 62.01 |
| Project X 0.05% ±10%, own rule | $42.46 | $4.3032 (9.563%, 234.6%/yr) | -5.641% | -138.4% | $45.56 (1.242%) | in range -236620..-234600, 11 ranges, HYPE 62.16 |
| Project X 0.05% ±20%, own rule | $44.24 | $2.2211 (4.936%, 121.1%/yr) | -1.682% | -41.3% | $45.56 (1.242%) | in range -237910..-233850, 3 ranges, HYPE 62.16 |
| Project X 0.3% ±10%, own rule | $44.13 | $5.6382 (12.529%, 307.4%/yr) | -1.923% | -47.2% | $45.55 (1.223%) | in range -236520..-234480, 9 ranges, HYPE 62.00 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.8449 (4.100%, 100.6%/yr) | -1.127% | -27.6% | $45.00 (0.000%) | LP fees $1.8868 + funding $0.0665 − hedge fees $0.1084 (135 trades); short 0.2251 vs LP 0.2305 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.49 | $4.5820 (10.182%, 249.8%/yr) | -1.125% | -27.6% | $45.00 (0.000%) | LP fees $4.7560 + funding $0.0781 − hedge fees $0.2521 (201 trades); short 0.1775 vs LP 0.2026 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0041 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1008 (0.224%, 5.5%/yr) | 0.224% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0835 (0.186%, 4.6%/yr) | 0.186% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 5.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1016 (0.226%, 5.5%/yr) | 0.226% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.57% realised 24h, HyperLend 5.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
