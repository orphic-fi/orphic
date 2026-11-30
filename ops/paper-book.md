# Paper book, junior strategies

Marked 2026-11-30T09:50:13Z, 8.71 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.04 | $1.0005 (2.215%, 92.9%/yr) | 1.944% | 81.5% | $47.47 (5.104%) | in range -235650..-233640, 4 ranges, HYPE 66.58 |
| Nest ±20%, own rule | $47.31 | $0.5361 (1.191%, 49.9%/yr) | 5.126% | 214.9% | $47.30 (5.106%) | in range -237550..-233480, 1 range, HYPE 66.58 |
| Project X 0.05% ±10%, own rule | $46.70 | $1.6699 (3.711%, 155.5%/yr) | 3.786% | 158.7% | $47.17 (4.829%) | in range -235680..-233660, 4 ranges, HYPE 66.51 |
| Project X 0.05% ±20%, own rule | $47.54 | $0.8391 (1.865%, 78.2%/yr) | 5.643% | 236.5% | $47.17 (4.829%) | in range -237510..-233440, 1 range, HYPE 66.51 |
| Project X 0.3% ±10%, own rule | $46.96 | $1.9360 (4.302%, 180.3%/yr) | 4.350% | 182.3% | $47.20 (4.884%) | in range -235620..-233580, 4 ranges, HYPE 66.43 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.83 | $0.6838 (1.520%, 63.7%/yr) | -0.372% | -15.6% | $45.00 (0.000%) | LP fees $0.6992 + funding $0.0332 − hedge fees $0.0486 (66 trades); short 0.1761 vs LP 0.1830 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.89 | $1.5242 (3.387%, 142.0%/yr) | -0.248% | -10.4% | $45.00 (0.000%) | LP fees $1.6005 + funding $0.0386 − hedge fees $0.1149 (106 trades); short 0.2363 vs LP 0.2369 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0024 (-0.005%, -0.2%/yr) | -0.005% | -0.2% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0437 (0.097%, 4.1%/yr) | 0.097% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0447 (0.099%, 4.2%/yr) | 0.099% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0445 (0.099%, 4.1%/yr) | 0.099% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.95% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
