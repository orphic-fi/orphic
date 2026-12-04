# Paper book, junior strategies

Marked 2026-12-04T22:53:16Z, 13.25 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.28 | $1.9067 (4.222%, 116.3%/yr) | -4.166% | -114.7% | $45.26 (0.212%) | in range -236260..-234240, 8 ranges, HYPE 60.66 |
| Nest ±20%, own rule | $42.89 | $1.1995 (2.666%, 73.4%/yr) | -4.678% | -128.9% | $45.09 (0.207%) | in range -237970..-233900, 3 ranges, HYPE 60.66 |
| Project X 0.05% ±10%, own rule | $42.53 | $3.3347 (7.410%, 204.1%/yr) | -5.496% | -151.4% | $45.06 (0.132%) | in range -236510..-234500, 9 ranges, HYPE 60.81 |
| Project X 0.05% ±20%, own rule | $43.37 | $1.7143 (3.809%, 104.9%/yr) | -3.618% | -99.6% | $45.06 (0.132%) | in range -237910..-233850, 3 ranges, HYPE 60.81 |
| Project X 0.3% ±10%, own rule | $42.40 | $4.2175 (9.372%, 258.1%/yr) | -5.787% | -159.4% | $45.08 (0.179%) | in range -236520..-234480, 9 ranges, HYPE 60.74 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.4000 (3.111%, 85.7%/yr) | -1.017% | -28.0% | $45.00 (0.000%) | LP fees $1.4378 + funding $0.0534 − hedge fees $0.0912 (115 trades); short 0.2261 vs LP 0.2591 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.34 | $3.3577 (7.462%, 205.5%/yr) | -1.473% | -40.6% | $45.00 (0.000%) | LP fees $3.5054 + funding $0.0637 − hedge fees $0.2114 (173 trades); short 0.3099 vs LP 0.2527 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.85 | $-0.1520 (-0.338%, -9.3%/yr) | -0.338% | -9.3% | $45.00 (0.000%) | Hypercore reports 3.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0873 (0.194%, 5.3%/yr) | 0.194% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0704 (0.156%, 4.3%/yr) | 0.156% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.96% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0860 (0.191%, 5.3%/yr) | 0.191% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.71% realised 24h, HyperLend 3.96% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
