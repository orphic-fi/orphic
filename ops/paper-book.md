# Paper book, junior strategies

Marked 2026-11-30T01:07:06Z, 8.34 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.62 | $0.9597 (2.125%, 92.9%/yr) | 1.000% | 43.7% | $47.01 (4.076%) | in range -235650..-233640, 4 ranges, HYPE 65.34 |
| Nest ±20%, own rule | $47.01 | $0.5144 (1.143%, 50.0%/yr) | 4.466% | 195.3% | $46.83 (4.076%) | in range -237550..-233480, 1 range, HYPE 65.34 |
| Project X 0.05% ±10%, own rule | $46.31 | $1.5944 (3.543%, 155.0%/yr) | 2.912% | 127.4% | $46.76 (3.920%) | in range -235680..-233660, 4 ranges, HYPE 65.40 |
| Project X 0.05% ±20%, own rule | $47.25 | $0.7968 (1.771%, 77.4%/yr) | 4.992% | 218.4% | $46.76 (3.920%) | in range -237510..-233440, 1 range, HYPE 65.40 |
| Project X 0.3% ±10%, own rule | $46.56 | $1.8224 (4.050%, 177.1%/yr) | 3.474% | 152.0% | $46.86 (4.131%) | in range -235620..-233580, 4 ranges, HYPE 65.52 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.85 | $0.6499 (1.444%, 63.2%/yr) | -0.329% | -14.4% | $45.00 (0.000%) | LP fees $0.6640 + funding $0.0320 − hedge fees $0.0461 (62 trades); short 0.1967 vs LP 0.2062 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.89 | $1.4350 (3.189%, 139.5%/yr) | -0.254% | -11.1% | $45.00 (0.000%) | LP fees $1.5076 + funding $0.0370 − hedge fees $0.1097 (100 trades); short 0.2676 vs LP 0.2746 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0011 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0419 (0.093%, 4.1%/yr) | 0.093% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0429 (0.095%, 4.2%/yr) | 0.095% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0427 (0.095%, 4.2%/yr) | 0.095% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.01% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
