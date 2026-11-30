# Paper book, junior strategies

Marked 2026-11-30T00:51:49Z, 8.33 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.72 | $0.9588 (2.123%, 93.0%/yr) | 1.223% | 53.6% | $47.12 (4.330%) | in range -235650..-233640, 4 ranges, HYPE 65.65 |
| Nest ±20%, own rule | $47.08 | $0.5139 (1.142%, 50.0%/yr) | 4.624% | 202.5% | $46.95 (4.330%) | in range -237550..-233480, 1 range, HYPE 65.65 |
| Project X 0.05% ±10%, own rule | $46.41 | $1.5927 (3.539%, 155.0%/yr) | 3.136% | 137.4% | $46.89 (4.195%) | in range -235680..-233660, 4 ranges, HYPE 65.74 |
| Project X 0.05% ±20%, own rule | $47.33 | $0.7974 (1.772%, 77.6%/yr) | 5.169% | 226.4% | $46.89 (4.195%) | in range -237510..-233440, 1 range, HYPE 65.74 |
| Project X 0.3% ±10%, own rule | $46.63 | $1.8212 (4.047%, 177.3%/yr) | 3.620% | 158.5% | $46.94 (4.301%) | in range -235620..-233580, 4 ranges, HYPE 65.73 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.85 | $0.6502 (1.445%, 63.3%/yr) | -0.327% | -14.3% | $45.00 (0.000%) | LP fees $0.6645 + funding $0.0318 − hedge fees $0.0461 (62 trades); short 0.1967 vs LP 0.1991 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.88 | $1.4338 (3.186%, 139.5%/yr) | -0.257% | -11.3% | $45.00 (0.000%) | LP fees $1.5066 + funding $0.0368 − hedge fees $0.1097 (100 trades); short 0.2676 vs LP 0.2659 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0011 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0419 (0.093%, 4.1%/yr) | 0.093% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0429 (0.095%, 4.2%/yr) | 0.095% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 4.78% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0427 (0.095%, 4.2%/yr) | 0.095% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.01% realised 24h, HyperLend 4.78% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
