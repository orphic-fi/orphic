# Paper book, junior strategies

Marked 2026-12-05T16:18:28Z, 13.98 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.51 | $2.0492 (4.537%, 118.5%/yr) | -8.082% | -211.0% | $43.59 (-3.491%) | in range -237250..-235240, 10 ranges, HYPE 56.18 |
| Nest ±20%, own rule | $41.47 | $1.3314 (2.959%, 77.3%/yr) | -7.845% | -204.9% | $43.42 (-3.503%) | in range -237970..-233900, 3 ranges, HYPE 56.18 |
| Project X 0.05% ±10%, own rule | $40.81 | $3.9720 (8.827%, 230.5%/yr) | -9.320% | -243.4% | $43.37 (-3.615%) | in range -237380..-235360, 10 ranges, HYPE 56.26 |
| Project X 0.05% ±20%, own rule | $42.07 | $2.0149 (4.478%, 116.9%/yr) | -6.520% | -170.3% | $43.37 (-3.615%) | in range -237910..-233850, 3 ranges, HYPE 56.26 |
| Project X 0.3% ±10%, own rule | $41.57 | $5.1747 (11.499%, 300.3%/yr) | -7.615% | -198.9% | $43.47 (-3.403%) | in range -236520..-234480, 9 ranges, HYPE 56.40 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.61 | $1.6663 (3.703%, 96.7%/yr) | -0.861% | -22.5% | $45.00 (0.000%) | LP fees $1.7042 + funding $0.0611 − hedge fees $0.0990 (123 trades); short 0.3569 vs LP 0.3788 HYPE; lowest margin 30% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.66 | $4.1879 (9.306%, 243.0%/yr) | -0.753% | -19.7% | $45.00 (0.000%) | LP fees $4.3480 + funding $0.0724 − hedge fees $0.2325 (188 trades); short 0.4738 vs LP 0.4830 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0101 (-0.022%, -0.6%/yr) | -0.022% | -0.6% | $45.00 (0.000%) | Hypercore reports 9.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0948 (0.211%, 5.5%/yr) | 0.211% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0763 (0.170%, 4.4%/yr) | 0.170% | 4.4% | $45.00 (0.000%) | liquidity index; supply APY now 8.35% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0941 (0.209%, 5.5%/yr) | 0.209% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.44% realised 24h, HyperLend 8.35% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
