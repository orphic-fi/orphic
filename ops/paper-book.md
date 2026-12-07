# Paper book, junior strategies

Marked 2026-12-07T00:05:02Z, 15.30 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.27 | $2.0748 (4.594%, 109.6%/yr) | -6.402% | -152.7% | $45.80 (1.418%) | in range -236040..-234020, 12 ranges, HYPE 62.12 |
| Nest ±20%, own rule | $43.48 | $1.3991 (3.109%, 74.2%/yr) | -3.381% | -80.6% | $45.64 (1.414%) | in range -237970..-233900, 3 ranges, HYPE 62.12 |
| Project X 0.05% ±10%, own rule | $42.56 | $4.3917 (9.759%, 232.8%/yr) | -5.420% | -129.3% | $45.58 (1.294%) | in range -236620..-234600, 11 ranges, HYPE 62.22 |
| Project X 0.05% ±20%, own rule | $44.30 | $2.2658 (5.035%, 120.1%/yr) | -1.548% | -36.9% | $45.58 (1.294%) | in range -237910..-233850, 3 ranges, HYPE 62.22 |
| Project X 0.3% ±10%, own rule | $44.32 | $5.7431 (12.763%, 304.4%/yr) | -1.517% | -36.2% | $45.69 (1.531%) | in range -236520..-234480, 9 ranges, HYPE 62.37 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.8844 (4.188%, 99.9%/yr) | -1.101% | -26.3% | $45.00 (0.000%) | LP fees $1.9264 + funding $0.0684 − hedge fees $0.1104 (139 trades); short 0.2335 vs LP 0.2294 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.49 | $4.6685 (10.374%, 247.5%/yr) | -1.134% | -27.0% | $45.00 (0.000%) | LP fees $4.8484 + funding $0.0798 − hedge fees $0.2597 (211 trades); short 0.1753 vs LP 0.1857 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0051 (-0.011%, -0.3%/yr) | -0.011% | -0.3% | $45.00 (0.000%) | Hypercore reports 7.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1034 (0.230%, 5.5%/yr) | 0.230% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0857 (0.190%, 4.5%/yr) | 0.190% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1042 (0.232%, 5.5%/yr) | 0.232% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 5.00% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
