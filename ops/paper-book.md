# Paper book, junior strategies

Marked 2026-12-04T16:09:50Z, 12.97 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.73 | $1.9023 (4.212%, 118.5%/yr) | -3.180% | -89.5% | $45.90 (1.630%) | in range -236260..-234240, 8 ranges, HYPE 62.38 |
| Nest ±20%, own rule | $43.31 | $1.1655 (2.590%, 72.9%/yr) | -3.762% | -105.9% | $45.73 (1.627%) | in range -237970..-233900, 3 ranges, HYPE 62.38 |
| Project X 0.05% ±10%, own rule | $43.59 | $3.1578 (7.017%, 197.5%/yr) | -3.126% | -88.0% | $45.71 (1.578%) | in range -235650..-233630, 8 ranges, HYPE 62.56 |
| Project X 0.05% ±20%, own rule | $43.75 | $1.6263 (3.614%, 101.7%/yr) | -2.780% | -78.2% | $45.71 (1.578%) | in range -237910..-233850, 3 ranges, HYPE 62.56 |
| Project X 0.3% ±10%, own rule | $43.34 | $3.9438 (8.764%, 246.6%/yr) | -3.691% | -103.9% | $45.71 (1.572%) | in range -235620..-233520, 8 ranges, HYPE 62.42 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.3224 (2.939%, 82.7%/yr) | -1.095% | -30.8% | $45.00 (0.000%) | LP fees $1.3599 + funding $0.0524 − hedge fees $0.0898 (113 trades); short 0.2236 vs LP 0.2166 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.33 | $3.1292 (6.954%, 195.7%/yr) | -1.479% | -41.6% | $45.00 (0.000%) | LP fees $3.2717 + funding $0.0618 − hedge fees $0.2043 (168 trades); short 0.4094 vs LP 0.4094 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0167 (0.037%, 1.0%/yr) | 0.037% | 1.0% | $45.00 (0.000%) | Hypercore reports 12.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0856 (0.190%, 5.4%/yr) | 0.190% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0690 (0.153%, 4.3%/yr) | 0.153% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0844 (0.187%, 5.3%/yr) | 0.187% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.78% realised 24h, HyperLend 3.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
