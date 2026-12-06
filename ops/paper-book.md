# Paper book, junior strategies

Marked 2026-12-06T14:56:10Z, 14.92 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.29 | $2.0651 (4.572%, 111.9%/yr) | -6.375% | -155.9% | $45.84 (1.501%) | in range -235970..-233960, 11 ranges, HYPE 62.22 |
| Nest ±20%, own rule | $43.49 | $1.3881 (3.085%, 75.5%/yr) | -3.351% | -82.0% | $45.67 (1.497%) | in range -237970..-233900, 3 ranges, HYPE 62.22 |
| Project X 0.05% ±10%, own rule | $42.50 | $4.3155 (9.590%, 234.6%/yr) | -5.548% | -135.7% | $45.62 (1.387%) | in range -236620..-234600, 11 ranges, HYPE 62.33 |
| Project X 0.05% ±20%, own rule | $44.29 | $2.2285 (4.952%, 121.1%/yr) | -1.568% | -38.4% | $45.62 (1.387%) | in range -237910..-233850, 3 ranges, HYPE 62.33 |
| Project X 0.3% ±10%, own rule | $44.22 | $5.6540 (12.564%, 307.4%/yr) | -1.735% | -42.5% | $45.67 (1.493%) | in range -236520..-234480, 9 ranges, HYPE 62.33 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8516 (4.115%, 100.7%/yr) | -1.113% | -27.2% | $45.00 (0.000%) | LP fees $1.8934 + funding $0.0666 − hedge fees $0.1084 (135 trades); short 0.2251 vs LP 0.2264 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.5954 (10.212%, 249.8%/yr) | -1.106% | -27.0% | $45.00 (0.000%) | LP fees $4.7699 + funding $0.0783 − hedge fees $0.2528 (202 trades); short 0.2008 vs LP 0.1873 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0052 (-0.012%, -0.3%/yr) | -0.012% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1011 (0.225%, 5.5%/yr) | 0.225% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0838 (0.186%, 4.6%/yr) | 0.186% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 5.79% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1019 (0.226%, 5.5%/yr) | 0.226% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.44% realised 24h, HyperLend 5.79% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
