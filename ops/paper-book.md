# Paper book, junior strategies

Marked 2026-12-06T14:25:24Z, 14.90 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.20 | $2.0630 (4.568%, 111.9%/yr) | -6.570% | -161.0% | $45.76 (1.311%) | in range -235970..-233960, 11 ranges, HYPE 61.99 |
| Nest ±20%, own rule | $43.43 | $1.3869 (3.082%, 75.5%/yr) | -3.478% | -85.2% | $45.59 (1.307%) | in range -237970..-233900, 3 ranges, HYPE 61.99 |
| Project X 0.05% ±10%, own rule | $42.47 | $4.3079 (9.573%, 234.5%/yr) | -5.628% | -137.9% | $45.56 (1.248%) | in range -236620..-234600, 11 ranges, HYPE 62.16 |
| Project X 0.05% ±20%, own rule | $44.25 | $2.2235 (4.941%, 121.0%/yr) | -1.673% | -41.0% | $45.56 (1.248%) | in range -237910..-233850, 3 ranges, HYPE 62.16 |
| Project X 0.3% ±10%, own rule | $44.15 | $5.6413 (12.536%, 307.1%/yr) | -1.895% | -46.4% | $45.57 (1.259%) | in range -236520..-234480, 9 ranges, HYPE 62.04 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8472 (4.105%, 100.6%/yr) | -1.121% | -27.5% | $45.00 (0.000%) | LP fees $1.8889 + funding $0.0666 − hedge fees $0.1084 (135 trades); short 0.2251 vs LP 0.2304 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $4.5842 (10.187%, 249.6%/yr) | -1.119% | -27.4% | $45.00 (0.000%) | LP fees $4.7587 + funding $0.0783 − hedge fees $0.2528 (202 trades); short 0.2008 vs LP 0.2005 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0039 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1009 (0.224%, 5.5%/yr) | 0.224% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0837 (0.186%, 4.6%/yr) | 0.186% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 5.81% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1017 (0.226%, 5.5%/yr) | 0.226% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.51% realised 24h, HyperLend 5.81% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
