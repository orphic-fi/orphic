# Paper book, junior strategies

Marked 2026-12-03T13:18:57Z, 11.85 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.88 | $1.8869 (4.178%, 128.7%/yr) | -7.265% | -223.7% | $44.31 (-1.887%) | in range -236260..-234240, 8 ranges, HYPE 58.12 |
| Nest ±20%, own rule | $41.93 | $1.0465 (2.325%, 71.6%/yr) | -6.820% | -210.0% | $44.15 (-1.896%) | in range -237970..-233900, 3 ranges, HYPE 58.12 |
| Project X 0.05% ±10%, own rule | $42.70 | $2.5432 (5.652%, 174.0%/yr) | -5.116% | -157.5% | $44.26 (-1.650%) | in range -236630..-234620, 7 ranges, HYPE 58.65 |
| Project X 0.05% ±20%, own rule | $42.26 | $1.2898 (2.866%, 88.3%/yr) | -6.093% | -187.6% | $44.26 (-1.650%) | in range -237910..-233850, 3 ranges, HYPE 58.65 |
| Project X 0.3% ±10%, own rule | $42.77 | $3.0982 (6.885%, 212.0%/yr) | -4.952% | -152.5% | $44.36 (-1.420%) | in range -236820..-234780, 7 ranges, HYPE 58.80 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.74 | $1.0380 (2.307%, 71.0%/yr) | -0.582% | -17.9% | $45.00 (0.000%) | LP fees $1.0618 + funding $0.0496 − hedge fees $0.0734 (94 trades); short 0.3392 vs LP 0.3101 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.60 | $2.4403 (5.423%, 167.0%/yr) | -0.897% | -27.6% | $45.00 (0.000%) | LP fees $2.5532 + funding $0.0551 − hedge fees $0.1680 (148 trades); short 0.3483 vs LP 0.2745 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0070 (0.016%, 0.5%/yr) | 0.016% | 0.5% | $45.00 (0.000%) | Hypercore reports 11.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0778 (0.173%, 5.3%/yr) | 0.173% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0635 (0.141%, 4.3%/yr) | 0.141% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0765 (0.170%, 5.2%/yr) | 0.170% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.63% realised 24h, HyperLend 3.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
