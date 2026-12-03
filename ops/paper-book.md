# Paper book, junior strategies

Marked 2026-12-03T23:03:59Z, 12.26 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.09 | $1.8952 (4.196%, 124.9%/yr) | -2.386% | -71.0% | $46.87 (3.771%) | in range -236260..-234240, 8 ranges, HYPE 64.97 |
| Nest ±20%, own rule | $43.78 | $1.1104 (2.468%, 73.5%/yr) | -2.711% | -80.7% | $46.70 (3.771%) | in range -237970..-233900, 3 ranges, HYPE 64.97 |
| Project X 0.05% ±10%, own rule | $44.44 | $2.8521 (6.338%, 188.7%/yr) | -1.238% | -36.9% | $46.83 (4.063%) | in range -235650..-233630, 8 ranges, HYPE 65.58 |
| Project X 0.05% ±20%, own rule | $44.21 | $1.4796 (3.288%, 97.9%/yr) | -1.749% | -52.1% | $46.83 (4.063%) | in range -237910..-233850, 3 ranges, HYPE 65.58 |
| Project X 0.3% ±10%, own rule | $44.25 | $3.5546 (7.899%, 235.2%/yr) | -1.656% | -49.3% | $46.93 (4.281%) | in range -235620..-233520, 8 ranges, HYPE 65.70 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.1956 (2.657%, 79.1%/yr) | -1.048% | -31.2% | $45.00 (0.000%) | LP fees $1.2299 + funding $0.0484 − hedge fees $0.0828 (102 trades); short 0.1411 vs LP 0.1477 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.33 | $2.8083 (6.241%, 185.8%/yr) | -1.498% | -44.6% | $45.00 (0.000%) | LP fees $2.9441 + funding $0.0544 − hedge fees $0.1902 (156 trades); short 0.2684 vs LP 0.2691 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0138 (0.031%, 0.9%/yr) | 0.031% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0803 (0.178%, 5.3%/yr) | 0.178% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0656 (0.146%, 4.3%/yr) | 0.146% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.29% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0791 (0.176%, 5.2%/yr) | 0.176% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 8.33% realised 24h, HyperLend 4.29% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
