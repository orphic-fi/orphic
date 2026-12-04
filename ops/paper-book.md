# Paper book, junior strategies

Marked 2026-12-04T16:25:12Z, 12.98 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.63 | $1.9023 (4.212%, 118.4%/yr) | -3.402% | -95.7% | $45.76 (1.313%) | in range -236260..-234240, 8 ranges, HYPE 62.00 |
| Nest ±20%, own rule | $43.21 | $1.1660 (2.591%, 72.8%/yr) | -3.968% | -111.5% | $45.59 (1.309%) | in range -237970..-233900, 3 ranges, HYPE 62.00 |
| Project X 0.05% ±10%, own rule | $43.38 | $3.1608 (7.024%, 197.5%/yr) | -3.590% | -100.9% | $45.54 (1.210%) | in range -235650..-233630, 8 ranges, HYPE 62.12 |
| Project X 0.05% ±20%, own rule | $43.64 | $1.6272 (3.616%, 101.7%/yr) | -3.024% | -85.0% | $45.54 (1.210%) | in range -237910..-233850, 3 ranges, HYPE 62.12 |
| Project X 0.3% ±10%, own rule | $43.22 | $3.9505 (8.779%, 246.8%/yr) | -3.950% | -111.1% | $45.61 (1.364%) | in range -235620..-233520, 8 ranges, HYPE 62.17 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.3232 (2.941%, 82.7%/yr) | -1.089% | -30.6% | $45.00 (0.000%) | LP fees $1.3607 + funding $0.0524 − hedge fees $0.0898 (113 trades); short 0.2236 vs LP 0.2271 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.34 | $3.1348 (6.966%, 195.9%/yr) | -1.467% | -41.2% | $45.00 (0.000%) | LP fees $3.2773 + funding $0.0618 − hedge fees $0.2043 (168 trades); short 0.4094 vs LP 0.4205 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0167 (0.037%, 1.0%/yr) | 0.037% | 1.0% | $45.00 (0.000%) | Hypercore reports 12.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0857 (0.190%, 5.4%/yr) | 0.190% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0691 (0.154%, 4.3%/yr) | 0.154% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0844 (0.188%, 5.3%/yr) | 0.188% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.78% realised 24h, HyperLend 3.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
