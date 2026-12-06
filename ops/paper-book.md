# Paper book, junior strategies

Marked 2026-12-06T10:51:16Z, 14.75 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.44 | $2.0578 (4.556%, 112.7%/yr) | -6.032% | -149.3% | $45.77 (1.343%) | OUT -237250..-235240, 10 ranges, HYPE 62.03 |
| Nest ±20%, own rule | $43.44 | $1.3801 (3.067%, 75.9%/yr) | -3.472% | -85.9% | $45.60 (1.339%) | in range -237970..-233900, 3 ranges, HYPE 62.03 |
| Project X 0.05% ±10%, own rule | $42.43 | $4.2613 (9.470%, 234.3%/yr) | -5.707% | -141.2% | $45.59 (1.303%) | in range -236620..-234600, 11 ranges, HYPE 62.23 |
| Project X 0.05% ±20%, own rule | $44.24 | $2.2006 (4.890%, 121.0%/yr) | -1.687% | -41.7% | $45.59 (1.303%) | in range -237910..-233850, 3 ranges, HYPE 62.23 |
| Project X 0.3% ±10%, own rule | $44.09 | $5.5804 (12.401%, 306.9%/yr) | -2.016% | -49.9% | $45.58 (1.282%) | in range -236520..-234480, 9 ranges, HYPE 62.07 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.49 | $1.8276 (4.061%, 100.5%/yr) | -1.140% | -28.2% | $45.00 (0.000%) | LP fees $1.8687 + funding $0.0659 − hedge fees $0.1070 (132 trades); short 0.2471 vs LP 0.2287 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $4.5333 (10.074%, 249.3%/yr) | -1.171% | -29.0% | $45.00 (0.000%) | LP fees $4.7052 + funding $0.0776 − hedge fees $0.2495 (198 trades); short 0.2339 vs LP 0.1987 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0062 (-0.014%, -0.3%/yr) | -0.014% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1000 (0.222%, 5.5%/yr) | 0.222% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0827 (0.184%, 4.5%/yr) | 0.184% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 4.40% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1008 (0.224%, 5.5%/yr) | 0.224% | 5.5% | $45.00 (0.000%) | in felix, 4 moves; Felix 5.85% realised 24h, HyperLend 4.40% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
