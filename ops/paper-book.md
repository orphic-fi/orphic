# Paper book, junior strategies

Marked 2026-12-03T19:03:52Z, 12.09 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.97 | $1.8922 (4.190%, 126.5%/yr) | -2.655% | -80.1% | $46.66 (3.302%) | in range -236260..-234240, 8 ranges, HYPE 64.40 |
| Nest ±20%, own rule | $43.66 | $1.0875 (2.417%, 72.9%/yr) | -2.987% | -90.2% | $46.49 (3.301%) | in range -237970..-233900, 3 ranges, HYPE 64.40 |
| Project X 0.05% ±10%, own rule | $44.18 | $2.7233 (6.052%, 182.7%/yr) | -1.831% | -55.3% | $46.67 (3.704%) | in range -235650..-233630, 8 ranges, HYPE 65.14 |
| Project X 0.05% ±20%, own rule | $44.08 | $1.4158 (3.146%, 95.0%/yr) | -2.055% | -62.0% | $46.67 (3.704%) | in range -237910..-233850, 3 ranges, HYPE 65.14 |
| Project X 0.3% ±10%, own rule | $43.81 | $3.3494 (7.443%, 224.7%/yr) | -2.634% | -79.5% | $46.67 (3.701%) | in range -235620..-233520, 8 ranges, HYPE 65.00 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.59 | $1.1422 (2.538%, 76.6%/yr) | -0.917% | -27.7% | $45.00 (0.000%) | LP fees $1.1734 + funding $0.0480 − hedge fees $0.0792 (98 trades); short 0.1598 vs LP 0.1568 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.35 | $2.6410 (5.869%, 177.2%/yr) | -1.450% | -43.8% | $45.00 (0.000%) | LP fees $2.7713 + funding $0.0536 − hedge fees $0.1839 (152 trades); short 0.3017 vs LP 0.2964 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0100 (0.022%, 0.7%/yr) | 0.022% | 0.7% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0792 (0.176%, 5.3%/yr) | 0.176% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0646 (0.144%, 4.3%/yr) | 0.144% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0779 (0.173%, 5.2%/yr) | 0.173% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 9.49% realised 24h, HyperLend 3.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
