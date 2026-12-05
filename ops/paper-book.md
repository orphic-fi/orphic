# Paper book, junior strategies

Marked 2026-12-05T14:46:15Z, 13.91 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.81 | $2.0478 (4.534%, 118.9%/yr) | -7.418% | -194.6% | $44.01 (-2.564%) | in range -237250..-235240, 10 ranges, HYPE 57.31 |
| Nest ±20%, own rule | $41.91 | $1.3249 (2.944%, 77.2%/yr) | -6.870% | -180.2% | $43.84 (-2.574%) | in range -237970..-233900, 3 ranges, HYPE 57.31 |
| Project X 0.05% ±10%, own rule | $41.04 | $3.9300 (8.733%, 229.1%/yr) | -8.808% | -231.1% | $43.82 (-2.618%) | in range -237380..-235360, 10 ranges, HYPE 57.47 |
| Project X 0.05% ±20%, own rule | $42.54 | $2.0015 (4.448%, 116.7%/yr) | -5.468% | -143.5% | $43.82 (-2.618%) | in range -237910..-233850, 3 ranges, HYPE 57.47 |
| Project X 0.3% ±10%, own rule | $42.15 | $5.1387 (11.419%, 299.6%/yr) | -6.344% | -166.4% | $43.92 (-2.403%) | in range -236520..-234480, 9 ranges, HYPE 57.61 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.60 | $1.6539 (3.675%, 96.4%/yr) | -0.890% | -23.3% | $45.00 (0.000%) | LP fees $1.6923 + funding $0.0606 − hedge fees $0.0990 (123 trades); short 0.3569 vs LP 0.3461 HYPE; lowest margin 30% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.63 | $4.1564 (9.237%, 242.3%/yr) | -0.827% | -21.7% | $45.00 (0.000%) | LP fees $4.3163 + funding $0.0717 − hedge fees $0.2316 (187 trades); short 0.4389 vs LP 0.4178 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0108 (-0.024%, -0.6%/yr) | -0.024% | -0.6% | $45.00 (0.000%) | Hypercore reports 9.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0943 (0.209%, 5.5%/yr) | 0.209% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0756 (0.168%, 4.4%/yr) | 0.168% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 9.85% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0934 (0.208%, 5.4%/yr) | 0.208% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.41% realised 24h, HyperLend 9.85% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
