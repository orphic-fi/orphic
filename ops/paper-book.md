# Paper book, junior strategies

Marked 2026-12-03T21:34:42Z, 12.20 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.00 | $1.8945 (4.195%, 125.5%/yr) | -2.576% | -77.1% | $46.65 (3.290%) | in range -236260..-234240, 8 ranges, HYPE 64.39 |
| Nest ±20%, own rule | $43.67 | $1.1055 (2.457%, 73.5%/yr) | -2.953% | -88.4% | $46.48 (3.289%) | in range -237970..-233900, 3 ranges, HYPE 64.39 |
| Project X 0.05% ±10%, own rule | $44.24 | $2.8219 (6.271%, 187.7%/yr) | -1.678% | -50.2% | $46.63 (3.629%) | in range -235650..-233630, 8 ranges, HYPE 65.05 |
| Project X 0.05% ±20%, own rule | $44.11 | $1.4641 (3.254%, 97.4%/yr) | -1.983% | -59.3% | $46.63 (3.629%) | in range -237910..-233850, 3 ranges, HYPE 65.05 |
| Project X 0.3% ±10%, own rule | $44.04 | $3.5122 (7.805%, 233.6%/yr) | -2.140% | -64.0% | $46.73 (3.843%) | in range -235620..-233520, 8 ranges, HYPE 65.17 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.52 | $1.1825 (2.628%, 78.6%/yr) | -1.056% | -31.6% | $45.00 (0.000%) | LP fees $1.2162 + funding $0.0481 − hedge fees $0.0819 (100 trades); short 0.1718 vs LP 0.1591 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.30 | $2.7736 (6.163%, 184.4%/yr) | -1.558% | -46.6% | $45.00 (0.000%) | LP fees $2.9083 + funding $0.0539 − hedge fees $0.1887 (154 trades); short 0.3219 vs LP 0.2904 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0130 (0.029%, 0.9%/yr) | 0.029% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0799 (0.177%, 5.3%/yr) | 0.177% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0651 (0.145%, 4.3%/yr) | 0.145% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.43% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0786 (0.175%, 5.2%/yr) | 0.175% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 8.67% realised 24h, HyperLend 5.43% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
