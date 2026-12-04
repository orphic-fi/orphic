# Paper book, junior strategies

Marked 2026-12-04T13:54:20Z, 12.88 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.04 | $1.9014 (4.210%, 119.3%/yr) | -2.496% | -70.7% | $46.47 (2.892%) | in range -236260..-234240, 8 ranges, HYPE 63.91 |
| Nest ±20%, own rule | $43.63 | $1.1590 (2.576%, 73.0%/yr) | -3.039% | -86.1% | $46.30 (2.890%) | in range -237970..-233900, 3 ranges, HYPE 63.91 |
| Project X 0.05% ±10%, own rule | $44.20 | $3.1071 (6.905%, 195.7%/yr) | -1.767% | -50.1% | $46.29 (2.876%) | in range -235650..-233630, 8 ranges, HYPE 64.14 |
| Project X 0.05% ±20%, own rule | $44.07 | $1.6032 (3.563%, 101.0%/yr) | -2.058% | -58.3% | $46.29 (2.876%) | in range -237910..-233850, 3 ranges, HYPE 64.14 |
| Project X 0.3% ±10%, own rule | $44.00 | $3.8893 (8.643%, 245.0%/yr) | -2.224% | -63.0% | $46.31 (2.917%) | in range -235620..-233520, 8 ranges, HYPE 64.05 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.3025 (2.895%, 82.0%/yr) | -1.118% | -31.7% | $45.00 (0.000%) | LP fees $1.3395 + funding $0.0519 − hedge fees $0.0888 (111 trades); short 0.1885 vs LP 0.1804 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.29 | $3.0839 (6.853%, 194.2%/yr) | -1.570% | -44.5% | $45.00 (0.000%) | LP fees $3.2258 + funding $0.0609 − hedge fees $0.2028 (166 trades); short 0.3574 vs LP 0.3393 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0159 (0.035%, 1.0%/yr) | 0.035% | 1.0% | $45.00 (0.000%) | Hypercore reports 12.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0848 (0.188%, 5.3%/yr) | 0.188% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0686 (0.152%, 4.3%/yr) | 0.152% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.83% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0836 (0.186%, 5.3%/yr) | 0.186% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.54% realised 24h, HyperLend 3.83% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
