# Paper book, junior strategies

Marked 2026-12-06T04:45:26Z, 14.50 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.40 | $2.0568 (4.554%, 114.7%/yr) | -6.131% | -154.4% | $45.39 (0.504%) | OUT -237250..-235240, 10 ranges, HYPE 61.02 |
| Nest ±20%, own rule | $43.17 | $1.3730 (3.051%, 76.8%/yr) | -4.074% | -102.6% | $45.22 (0.499%) | in range -237970..-233900, 3 ranges, HYPE 61.02 |
| Project X 0.05% ±10%, own rule | $42.13 | $4.2000 (9.333%, 235.0%/yr) | -6.374% | -160.5% | $45.14 (0.320%) | in range -236620..-234600, 11 ranges, HYPE 61.04 |
| Project X 0.05% ±20%, own rule | $43.88 | $2.1617 (4.804%, 121.0%/yr) | -2.479% | -62.4% | $45.14 (0.320%) | in range -237910..-233850, 3 ranges, HYPE 61.04 |
| Project X 0.3% ±10%, own rule | $43.77 | $5.4980 (12.218%, 307.6%/yr) | -2.740% | -69.0% | $45.20 (0.449%) | in range -236520..-234480, 9 ranges, HYPE 61.06 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.7946 (3.988%, 100.4%/yr) | -1.019% | -25.7% | $45.00 (0.000%) | LP fees $1.8342 + funding $0.0647 − hedge fees $0.1043 (129 trades); short 0.2591 vs LP 0.2569 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.57 | $4.4647 (9.922%, 249.8%/yr) | -0.962% | -24.2% | $45.00 (0.000%) | LP fees $4.6326 + funding $0.0763 − hedge fees $0.2443 (195 trades); short 0.2458 vs LP 0.2463 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0069 (-0.015%, -0.4%/yr) | -0.015% | -0.4% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0984 (0.219%, 5.5%/yr) | 0.219% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0813 (0.181%, 4.5%/yr) | 0.181% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.47% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0991 (0.220%, 5.5%/yr) | 0.220% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 6.53% realised 24h, HyperLend 7.47% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
