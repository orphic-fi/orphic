# Paper book, junior strategies

Marked 2026-12-03T18:51:22Z, 12.08 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.91 | $1.8921 (4.189%, 126.5%/yr) | -2.772% | -83.7% | $46.53 (3.024%) | in range -236260..-234240, 8 ranges, HYPE 64.07 |
| Nest ±20%, own rule | $43.59 | $1.0868 (2.415%, 73.0%/yr) | -3.130% | -94.6% | $46.36 (3.022%) | in range -237970..-233900, 3 ranges, HYPE 64.07 |
| Project X 0.05% ±10%, own rule | $44.02 | $2.7198 (6.044%, 182.6%/yr) | -2.177% | -65.8% | $46.50 (3.334%) | in range -235650..-233630, 8 ranges, HYPE 64.69 |
| Project X 0.05% ±20%, own rule | $43.99 | $1.4135 (3.141%, 94.9%/yr) | -2.241% | -67.7% | $46.50 (3.334%) | in range -237910..-233850, 3 ranges, HYPE 64.69 |
| Project X 0.3% ±10%, own rule | $43.75 | $3.3475 (7.439%, 224.7%/yr) | -2.784% | -84.1% | $46.60 (3.549%) | in range -235620..-233520, 8 ranges, HYPE 64.82 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.58 | $1.1401 (2.533%, 76.5%/yr) | -0.923% | -27.9% | $45.00 (0.000%) | LP fees $1.1714 + funding $0.0478 − hedge fees $0.0792 (98 trades); short 0.1598 vs LP 0.1667 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.35 | $2.6398 (5.866%, 177.2%/yr) | -1.454% | -43.9% | $45.00 (0.000%) | LP fees $2.7697 + funding $0.0534 − hedge fees $0.1833 (151 trades); short 0.2825 vs LP 0.3039 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0100 (0.022%, 0.7%/yr) | 0.022% | 0.7% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0791 (0.176%, 5.3%/yr) | 0.176% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0646 (0.144%, 4.3%/yr) | 0.144% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0778 (0.173%, 5.2%/yr) | 0.173% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 9.55% realised 24h, HyperLend 3.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
