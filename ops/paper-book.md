# Paper book, junior strategies

Marked 2026-12-05T14:16:50Z, 13.89 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.91 | $2.0473 (4.533%, 119.1%/yr) | -7.204% | -189.3% | $44.17 (-2.201%) | in range -237250..-235240, 10 ranges, HYPE 57.74 |
| Nest ±20%, own rule | $42.07 | $1.3227 (2.939%, 77.2%/yr) | -6.511% | -171.1% | $44.01 (-2.211%) | in range -237970..-233900, 3 ranges, HYPE 57.74 |
| Project X 0.05% ±10%, own rule | $41.12 | $3.9156 (8.701%, 228.6%/yr) | -8.617% | -226.4% | $44.04 (-2.134%) | in range -237380..-235360, 10 ranges, HYPE 58.06 |
| Project X 0.05% ±20%, own rule | $42.76 | $1.9980 (4.440%, 116.7%/yr) | -4.986% | -131.0% | $44.04 (-2.134%) | in range -237910..-233850, 3 ranges, HYPE 58.06 |
| Project X 0.3% ±10%, own rule | $42.29 | $5.1264 (11.392%, 299.3%/yr) | -6.033% | -158.5% | $44.04 (-2.127%) | in range -236520..-234480, 9 ranges, HYPE 57.95 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.58 | $1.6508 (3.668%, 96.4%/yr) | -0.928% | -24.4% | $45.00 (0.000%) | LP fees $1.6892 + funding $0.0606 − hedge fees $0.0990 (123 trades); short 0.3569 vs LP 0.3306 HYPE; lowest margin 30% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.60 | $4.1456 (9.212%, 242.0%/yr) | -0.879% | -23.1% | $45.00 (0.000%) | LP fees $4.3054 + funding $0.0717 − hedge fees $0.2316 (187 trades); short 0.4389 vs LP 0.4002 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0115 (-0.026%, -0.7%/yr) | -0.026% | -0.7% | $45.00 (0.000%) | Hypercore reports 9.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0941 (0.209%, 5.5%/yr) | 0.209% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0754 (0.168%, 4.4%/yr) | 0.168% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 9.12% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0932 (0.207%, 5.4%/yr) | 0.207% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.41% realised 24h, HyperLend 9.12% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
