# Paper book, junior strategies

Marked 2026-12-06T04:14:44Z, 14.47 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.40 | $2.0568 (4.554%, 114.8%/yr) | -6.130% | -154.6% | $45.40 (0.512%) | OUT -237250..-235240, 10 ranges, HYPE 61.03 |
| Nest ±20%, own rule | $43.17 | $1.3724 (3.050%, 76.9%/yr) | -4.070% | -102.6% | $45.23 (0.507%) | in range -237970..-233900, 3 ranges, HYPE 61.03 |
| Project X 0.05% ±10%, own rule | $42.11 | $4.1947 (9.322%, 235.1%/yr) | -6.416% | -161.8% | $45.12 (0.272%) | in range -236620..-234600, 11 ranges, HYPE 60.98 |
| Project X 0.05% ±20%, own rule | $43.87 | $2.1587 (4.797%, 121.0%/yr) | -2.522% | -63.6% | $45.12 (0.272%) | in range -237910..-233850, 3 ranges, HYPE 60.98 |
| Project X 0.3% ±10%, own rule | $43.76 | $5.4910 (12.202%, 307.7%/yr) | -2.766% | -69.7% | $45.20 (0.435%) | in range -236520..-234480, 9 ranges, HYPE 61.05 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.7919 (3.982%, 100.4%/yr) | -1.024% | -25.8% | $45.00 (0.000%) | LP fees $1.8315 + funding $0.0647 − hedge fees $0.1043 (129 trades); short 0.2591 vs LP 0.2583 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.56 | $4.4585 (9.908%, 249.8%/yr) | -0.976% | -24.6% | $45.00 (0.000%) | LP fees $4.6264 + funding $0.0763 − hedge fees $0.2443 (195 trades); short 0.2458 vs LP 0.2471 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0066 (-0.015%, -0.4%/yr) | -0.015% | -0.4% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0982 (0.218%, 5.5%/yr) | 0.218% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0811 (0.180%, 4.5%/yr) | 0.180% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 8.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0989 (0.220%, 5.5%/yr) | 0.220% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 6.59% realised 24h, HyperLend 8.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
