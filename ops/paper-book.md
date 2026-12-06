# Paper book, junior strategies

Marked 2026-12-06T12:38:14Z, 14.82 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.46 | $2.0578 (4.556%, 112.2%/yr) | -5.984% | -147.3% | $46.01 (1.867%) | OUT -237250..-235240, 10 ranges, HYPE 62.67 |
| Nest ±20%, own rule | $43.59 | $1.3830 (3.073%, 75.7%/yr) | -3.130% | -77.1% | $45.84 (1.864%) | in range -237970..-233900, 3 ranges, HYPE 62.67 |
| Project X 0.05% ±10%, own rule | $42.53 | $4.2806 (9.512%, 234.2%/yr) | -5.480% | -134.9% | $45.78 (1.743%) | in range -236620..-234600, 11 ranges, HYPE 62.76 |
| Project X 0.05% ±20%, own rule | $44.38 | $2.2140 (4.920%, 121.1%/yr) | -1.368% | -33.7% | $45.78 (1.743%) | in range -237910..-233850, 3 ranges, HYPE 62.76 |
| Project X 0.3% ±10%, own rule | $44.25 | $5.6116 (12.470%, 307.0%/yr) | -1.677% | -41.3% | $45.81 (1.791%) | in range -236520..-234480, 9 ranges, HYPE 62.69 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.48 | $1.8388 (4.086%, 100.6%/yr) | -1.165% | -28.7% | $45.00 (0.000%) | LP fees $1.8805 + funding $0.0663 − hedge fees $0.1080 (134 trades); short 0.2402 vs LP 0.2162 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.46 | $4.5592 (10.132%, 249.5%/yr) | -1.189% | -29.3% | $45.00 (0.000%) | LP fees $4.7326 + funding $0.0780 − hedge fees $0.2513 (200 trades); short 0.2076 vs LP 0.1701 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0048 (-0.011%, -0.3%/yr) | -0.011% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1005 (0.223%, 5.5%/yr) | 0.223% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0832 (0.185%, 4.6%/yr) | 0.185% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 5.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1013 (0.225%, 5.5%/yr) | 0.225% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.68% realised 24h, HyperLend 5.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
