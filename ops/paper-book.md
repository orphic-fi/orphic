# Paper book, junior strategies

Marked 2026-12-01T06:56:12Z, 9.59 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.09 | $1.4925 (3.305%, 125.8%/yr) | 4.265% | 162.4% | $48.40 (7.164%) | in range -235650..-233640, 4 ranges, HYPE 69.08 |
| Nest ±20%, own rule | $48.00 | $0.7983 (1.774%, 67.5%/yr) | 6.678% | 254.2% | $48.23 (7.169%) | in range -237550..-233480, 1 range, HYPE 69.08 |
| Project X 0.05% ±10%, own rule | $47.42 | $1.8856 (4.190%, 159.5%/yr) | 5.368% | 204.4% | $48.10 (6.892%) | in range -235680..-233660, 4 ranges, HYPE 69.01 |
| Project X 0.05% ±20%, own rule | $48.11 | $0.9572 (2.127%, 81.0%/yr) | 6.919% | 263.4% | $48.10 (6.892%) | in range -237510..-233440, 1 range, HYPE 69.01 |
| Project X 0.3% ±10%, own rule | $47.80 | $2.2320 (4.960%, 188.8%/yr) | 6.218% | 236.8% | $48.10 (6.899%) | in range -235620..-233580, 4 ranges, HYPE 68.87 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.78 | $0.7770 (1.727%, 65.7%/yr) | -0.495% | -18.8% | $45.00 (0.000%) | LP fees $0.7977 + funding $0.0348 − hedge fees $0.0555 (78 trades); short 0.1208 vs LP 0.1326 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.88 | $1.7569 (3.904%, 148.6%/yr) | -0.259% | -9.8% | $45.00 (0.000%) | LP fees $1.8428 + funding $0.0406 − hedge fees $0.1265 (117 trades); short 0.1214 vs LP 0.1397 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0010 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0482 (0.107%, 4.1%/yr) | 0.107% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0490 (0.109%, 4.1%/yr) | 0.109% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.15% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0488 (0.108%, 4.1%/yr) | 0.108% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.18% realised 24h, HyperLend 4.15% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
