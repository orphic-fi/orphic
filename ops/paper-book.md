# Paper book, junior strategies

Marked 2026-12-06T10:35:53Z, 14.74 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.44 | $2.0578 (4.556%, 112.8%/yr) | -6.041% | -149.6% | $45.73 (1.246%) | OUT -237250..-235240, 10 ranges, HYPE 61.92 |
| Nest ±20%, own rule | $43.41 | $1.3798 (3.066%, 75.9%/yr) | -3.537% | -87.6% | $45.56 (1.242%) | in range -237970..-233900, 3 ranges, HYPE 61.92 |
| Project X 0.05% ±10%, own rule | $42.41 | $4.2584 (9.463%, 234.3%/yr) | -5.757% | -142.6% | $45.54 (1.208%) | in range -236620..-234600, 11 ranges, HYPE 62.11 |
| Project X 0.05% ±20%, own rule | $44.21 | $2.1984 (4.885%, 121.0%/yr) | -1.756% | -43.5% | $45.54 (1.208%) | in range -237910..-233850, 3 ranges, HYPE 62.11 |
| Project X 0.3% ±10%, own rule | $44.06 | $5.5766 (12.392%, 306.9%/yr) | -2.080% | -51.5% | $45.53 (1.187%) | in range -236520..-234480, 9 ranges, HYPE 61.96 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.8256 (4.057%, 100.5%/yr) | -1.139% | -28.2% | $45.00 (0.000%) | LP fees $1.8667 + funding $0.0659 − hedge fees $0.1070 (132 trades); short 0.2471 vs LP 0.2314 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $4.5299 (10.066%, 249.3%/yr) | -1.168% | -28.9% | $45.00 (0.000%) | LP fees $4.7018 + funding $0.0776 − hedge fees $0.2495 (198 trades); short 0.2339 vs LP 0.2041 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0061 (-0.014%, -0.3%/yr) | -0.014% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0999 (0.222%, 5.5%/yr) | 0.222% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0826 (0.184%, 4.5%/yr) | 0.184% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 4.40% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1007 (0.224%, 5.5%/yr) | 0.224% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.88% realised 24h, HyperLend 4.40% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
