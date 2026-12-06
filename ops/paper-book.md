# Paper book, junior strategies

Marked 2026-12-06T17:59:06Z, 15.05 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.93 | $2.0700 (4.583%, 111.2%/yr) | -7.163% | -173.8% | $45.50 (0.738%) | in range -235970..-233960, 11 ranges, HYPE 61.30 |
| Nest ±20%, own rule | $43.26 | $1.3909 (3.091%, 75.0%/yr) | -3.865% | -93.8% | $45.33 (0.733%) | in range -237970..-233900, 3 ranges, HYPE 61.30 |
| Project X 0.05% ±10%, own rule | $42.37 | $4.3442 (9.654%, 234.2%/yr) | -5.850% | -141.9% | $45.30 (0.661%) | in range -236620..-234600, 11 ranges, HYPE 61.45 |
| Project X 0.05% ±20%, own rule | $44.07 | $2.2367 (4.970%, 120.6%/yr) | -2.057% | -49.9% | $45.30 (0.661%) | in range -237910..-233850, 3 ranges, HYPE 61.45 |
| Project X 0.3% ±10%, own rule | $44.01 | $5.6739 (12.609%, 305.8%/yr) | -2.196% | -53.3% | $45.30 (0.667%) | in range -236520..-234480, 9 ranges, HYPE 61.33 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.51 | $1.8589 (4.131%, 100.2%/yr) | -1.097% | -26.6% | $45.00 (0.000%) | LP fees $1.9006 + funding $0.0672 − hedge fees $0.1089 (136 trades); short 0.2417 vs LP 0.2474 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.51 | $4.6116 (10.248%, 248.6%/yr) | -1.094% | -26.5% | $45.00 (0.000%) | LP fees $4.7874 + funding $0.0787 − hedge fees $0.2546 (205 trades); short 0.2097 vs LP 0.2348 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0043 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1018 (0.226%, 5.5%/yr) | 0.226% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0845 (0.188%, 4.6%/yr) | 0.188% | 4.6% | $45.00 (0.000%) | liquidity index; supply APY now 3.76% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1026 (0.228%, 5.5%/yr) | 0.228% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.10% realised 24h, HyperLend 3.76% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
