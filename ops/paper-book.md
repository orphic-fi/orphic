# Paper book, junior strategies

Marked 2026-12-03T18:36:02Z, 12.07 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.80 | $1.8919 (4.189%, 126.6%/yr) | -3.011% | -91.0% | $46.31 (2.538%) | in range -236260..-234240, 8 ranges, HYPE 63.48 |
| Nest ±20%, own rule | $43.47 | $1.0852 (2.411%, 72.9%/yr) | -3.396% | -102.7% | $46.14 (2.536%) | in range -237970..-233900, 3 ranges, HYPE 63.48 |
| Project X 0.05% ±10%, own rule | $43.79 | $2.7114 (6.025%, 182.2%/yr) | -2.682% | -81.1% | $46.28 (2.842%) | in range -235650..-233630, 8 ranges, HYPE 64.10 |
| Project X 0.05% ±20%, own rule | $43.87 | $1.4086 (3.130%, 94.6%/yr) | -2.509% | -75.9% | $46.28 (2.842%) | in range -237910..-233850, 3 ranges, HYPE 64.10 |
| Project X 0.3% ±10%, own rule | $43.50 | $3.3329 (7.407%, 223.9%/yr) | -3.327% | -100.6% | $46.37 (3.043%) | in range -235620..-233520, 8 ranges, HYPE 64.20 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.57 | $1.1358 (2.524%, 76.3%/yr) | -0.949% | -28.7% | $45.00 (0.000%) | LP fees $1.1671 + funding $0.0478 − hedge fees $0.0792 (98 trades); short 0.1598 vs LP 0.1800 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.31 | $2.6275 (5.839%, 176.5%/yr) | -1.527% | -46.2% | $45.00 (0.000%) | LP fees $2.7574 + funding $0.0534 − hedge fees $0.1833 (151 trades); short 0.2825 vs LP 0.3293 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0094 (0.021%, 0.6%/yr) | 0.021% | 0.6% | $45.00 (0.000%) | Hypercore reports 11.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0791 (0.176%, 5.3%/yr) | 0.176% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0645 (0.143%, 4.3%/yr) | 0.143% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0778 (0.173%, 5.2%/yr) | 0.173% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 9.69% realised 24h, HyperLend 3.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
