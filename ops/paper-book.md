# Paper book, junior strategies

Marked 2026-11-30T18:11:28Z, 9.06 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.63 | $1.1953 (2.647%, 106.7%/yr) | 1.035% | 41.7% | $46.77 (3.559%) | in range -235650..-233640, 4 ranges, HYPE 64.71 |
| Nest ±20%, own rule | $46.98 | $0.6399 (1.422%, 57.3%/yr) | 4.403% | 177.5% | $46.60 (3.558%) | in range -237550..-233480, 1 range, HYPE 64.71 |
| Project X 0.05% ±10%, own rule | $46.19 | $1.7509 (3.891%, 156.8%/yr) | 2.646% | 106.7% | $46.46 (3.247%) | in range -235680..-233660, 4 ranges, HYPE 64.59 |
| Project X 0.05% ±20%, own rule | $47.12 | $0.8710 (1.935%, 78.0%/yr) | 4.700% | 189.4% | $46.46 (3.247%) | in range -237510..-233440, 1 range, HYPE 64.59 |
| Project X 0.3% ±10%, own rule | $46.46 | $2.0557 (4.568%, 184.1%/yr) | 3.248% | 130.9% | $46.51 (3.353%) | in range -235620..-233580, 4 ranges, HYPE 64.58 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.84 | $0.7085 (1.574%, 63.5%/yr) | -0.360% | -14.5% | $45.00 (0.000%) | LP fees $0.7258 + funding $0.0333 − hedge fees $0.0506 (70 trades); short 0.2169 vs LP 0.2244 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.95 | $1.6197 (3.599%, 145.1%/yr) | -0.119% | -4.8% | $45.00 (0.000%) | LP fees $1.6985 + funding $0.0387 − hedge fees $0.1174 (108 trades); short 0.3222 vs LP 0.3166 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0010 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0453 (0.101%, 4.1%/yr) | 0.101% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0462 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0460 (0.102%, 4.1%/yr) | 0.102% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.88% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
