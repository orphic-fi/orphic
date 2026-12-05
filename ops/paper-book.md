# Paper book, junior strategies

Marked 2026-12-05T00:53:20Z, 13.33 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.01 | $1.9109 (4.231%, 115.8%/yr) | -4.765% | -130.4% | $44.92 (-0.533%) | in range -236260..-234240, 8 ranges, HYPE 59.76 |
| Nest ±20%, own rule | $42.66 | $1.2320 (2.738%, 74.9%/yr) | -5.199% | -142.3% | $44.76 (-0.540%) | in range -237970..-233900, 3 ranges, HYPE 59.76 |
| Project X 0.05% ±10%, own rule | $42.45 | $3.4858 (7.746%, 212.0%/yr) | -5.672% | -155.3% | $44.78 (-0.494%) | in range -236510..-234500, 9 ranges, HYPE 60.05 |
| Project X 0.05% ±20%, own rule | $43.22 | $1.7857 (3.968%, 108.6%/yr) | -3.964% | -108.5% | $44.78 (-0.494%) | in range -237910..-233850, 3 ranges, HYPE 60.05 |
| Project X 0.3% ±10%, own rule | $42.47 | $4.4722 (9.938%, 272.0%/yr) | -5.617% | -153.7% | $44.86 (-0.307%) | in range -236520..-234480, 9 ranges, HYPE 60.15 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.60 | $1.4633 (3.252%, 89.0%/yr) | -0.882% | -24.1% | $45.00 (0.000%) | LP fees $1.5011 + funding $0.0542 − hedge fees $0.0919 (116 trades); short 0.2520 vs LP 0.2783 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.50 | $3.5803 (7.956%, 217.8%/yr) | -1.106% | -30.3% | $45.00 (0.000%) | LP fees $3.7296 + funding $0.0645 − hedge fees $0.2139 (175 trades); short 0.2203 vs LP 0.2833 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0240 (-0.053%, -1.5%/yr) | -0.053% | -1.5% | $45.00 (0.000%) | Hypercore reports 8.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0884 (0.196%, 5.4%/yr) | 0.196% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0708 (0.157%, 4.3%/yr) | 0.157% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.15% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0871 (0.194%, 5.3%/yr) | 0.194% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.15% realised 24h, HyperLend 5.15% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
