# Paper book, junior strategies

Marked 2026-11-30T15:33:54Z, 8.95 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.08 | $1.0534 (2.332%, 95.2%/yr) | -0.188% | -7.7% | $46.39 (2.707%) | in range -235650..-233640, 4 ranges, HYPE 63.68 |
| Nest ±20%, own rule | $46.63 | $0.5643 (1.254%, 51.2%/yr) | 3.623% | 147.8% | $46.22 (2.705%) | in range -237550..-233480, 1 range, HYPE 63.68 |
| Project X 0.05% ±10%, own rule | $45.78 | $1.7152 (3.812%, 155.5%/yr) | 1.727% | 70.4% | $46.10 (2.439%) | in range -235680..-233660, 4 ranges, HYPE 63.61 |
| Project X 0.05% ±20%, own rule | $46.82 | $0.8489 (1.887%, 77.0%/yr) | 4.051% | 165.3% | $46.10 (2.439%) | in range -237510..-233440, 1 range, HYPE 63.61 |
| Project X 0.3% ±10%, own rule | $46.07 | $2.0104 (4.467%, 182.3%/yr) | 2.379% | 97.1% | $46.19 (2.645%) | in range -235620..-233580, 4 ranges, HYPE 63.72 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.83 | $0.6914 (1.536%, 62.7%/yr) | -0.384% | -15.7% | $45.00 (0.000%) | LP fees $0.7075 + funding $0.0342 − hedge fees $0.0502 (69 trades); short 0.2308 vs LP 0.2460 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.90 | $1.5838 (3.520%, 143.6%/yr) | -0.214% | -8.7% | $45.00 (0.000%) | LP fees $1.6614 + funding $0.0399 − hedge fees $0.1174 (108 trades); short 0.3222 vs LP 0.3539 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0001 (-0.000%, -0.0%/yr) | -0.000% | -0.0% | $45.00 (0.000%) | Hypercore reports 12.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0448 (0.100%, 4.1%/yr) | 0.100% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0458 (0.102%, 4.1%/yr) | 0.102% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 3.94% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0456 (0.101%, 4.1%/yr) | 0.101% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.91% realised 24h, HyperLend 3.94% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
