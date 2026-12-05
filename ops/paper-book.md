# Paper book, junior strategies

Marked 2026-12-05T15:16:58Z, 13.93 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.69 | $2.0482 (4.535%, 118.8%/yr) | -7.690% | -201.4% | $43.82 (-2.968%) | in range -237250..-235240, 10 ranges, HYPE 56.82 |
| Nest ±20%, own rule | $41.72 | $1.3267 (2.948%, 77.2%/yr) | -7.286% | -190.8% | $43.66 (-2.978%) | in range -237970..-233900, 3 ranges, HYPE 56.82 |
| Project X 0.05% ±10%, own rule | $40.95 | $3.9433 (8.763%, 229.5%/yr) | -8.992% | -235.5% | $43.65 (-3.009%) | in range -237380..-235360, 10 ranges, HYPE 57.00 |
| Project X 0.05% ±20%, own rule | $42.36 | $2.0052 (4.456%, 116.7%/yr) | -5.873% | -153.8% | $43.65 (-3.009%) | in range -237910..-233850, 3 ranges, HYPE 57.00 |
| Project X 0.3% ±10%, own rule | $41.80 | $5.1462 (11.436%, 299.5%/yr) | -7.116% | -186.4% | $43.65 (-3.005%) | in range -236520..-234480, 9 ranges, HYPE 56.88 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.61 | $1.6574 (3.683%, 96.5%/yr) | -0.871% | -22.8% | $45.00 (0.000%) | LP fees $1.6956 + funding $0.0609 − hedge fees $0.0990 (123 trades); short 0.3569 vs LP 0.3588 HYPE; lowest margin 30% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.64 | $4.1633 (9.252%, 242.3%/yr) | -0.796% | -20.9% | $45.00 (0.000%) | LP fees $4.3229 + funding $0.0721 − hedge fees $0.2316 (187 trades); short 0.4389 vs LP 0.4567 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0106 (-0.024%, -0.6%/yr) | -0.024% | -0.6% | $45.00 (0.000%) | Hypercore reports 9.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0945 (0.210%, 5.5%/yr) | 0.210% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0759 (0.169%, 4.4%/yr) | 0.169% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 8.67% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0937 (0.208%, 5.5%/yr) | 0.208% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.41% realised 24h, HyperLend 8.67% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
