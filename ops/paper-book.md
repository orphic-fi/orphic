# Paper book, junior strategies

Marked 2026-11-30T17:10:05Z, 9.01 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.71 | $1.1696 (2.590%, 104.9%/yr) | 1.199% | 48.6% | $46.87 (3.787%) | in range -235650..-233640, 4 ranges, HYPE 64.99 |
| Nest ±20%, own rule | $47.04 | $0.6263 (1.392%, 56.4%/yr) | 4.526% | 183.3% | $46.70 (3.787%) | in range -237550..-233480, 1 range, HYPE 64.99 |
| Project X 0.05% ±10%, own rule | $46.25 | $1.7414 (3.870%, 156.7%/yr) | 2.786% | 112.8% | $46.54 (3.416%) | in range -235680..-233660, 4 ranges, HYPE 64.79 |
| Project X 0.05% ±20%, own rule | $47.16 | $0.8671 (1.927%, 78.0%/yr) | 4.810% | 194.8% | $46.54 (3.416%) | in range -237510..-233440, 1 range, HYPE 64.79 |
| Project X 0.3% ±10%, own rule | $46.48 | $2.0423 (4.538%, 183.8%/yr) | 3.288% | 133.1% | $46.54 (3.422%) | in range -235620..-233580, 4 ranges, HYPE 64.66 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.84 | $0.7060 (1.569%, 63.5%/yr) | -0.361% | -14.6% | $45.00 (0.000%) | LP fees $0.7226 + funding $0.0337 − hedge fees $0.0502 (69 trades); short 0.2308 vs LP 0.2199 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.93 | $1.6093 (3.576%, 144.8%/yr) | -0.145% | -5.9% | $45.00 (0.000%) | LP fees $1.6875 + funding $0.0392 − hedge fees $0.1174 (108 trades); short 0.3222 vs LP 0.3129 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0005 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0451 (0.100%, 4.1%/yr) | 0.100% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0461 (0.102%, 4.1%/yr) | 0.102% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0459 (0.102%, 4.1%/yr) | 0.102% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.88% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
