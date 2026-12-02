# Paper book, junior strategies

Marked 2026-12-02T19:24:08Z, 11.11 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.95 | $1.7800 (3.941%, 129.5%/yr) | 1.737% | 57.1% | $47.51 (5.204%) | in range -234850..-232840, 5 ranges, HYPE 66.71 |
| Nest ±20%, own rule | $46.68 | $0.9501 (2.111%, 69.4%/yr) | 3.735% | 122.7% | $47.34 (5.207%) | in range -235920..-231850, 2 ranges, HYPE 66.71 |
| Project X 0.05% ±10%, own rule | $46.48 | $2.1752 (4.834%, 158.9%/yr) | 3.296% | 108.3% | $47.25 (4.991%) | in range -234910..-232900, 5 ranges, HYPE 66.70 |
| Project X 0.05% ±20%, own rule | $46.70 | $1.1151 (2.478%, 81.4%/yr) | 3.784% | 124.4% | $47.25 (4.991%) | in range -235870..-231810, 2 ranges, HYPE 66.70 |
| Project X 0.3% ±10%, own rule | $46.78 | $2.6058 (5.791%, 190.3%/yr) | 3.953% | 129.9% | $47.30 (5.105%) | in range -234840..-232800, 5 ranges, HYPE 66.70 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.79 | $0.9008 (2.002%, 65.8%/yr) | -0.468% | -15.4% | $45.00 (0.000%) | LP fees $0.9222 + funding $0.0430 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3478 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.03 | $2.0432 (4.540%, 149.2%/yr) | 0.072% | 2.4% | $45.00 (0.000%) | LP fees $2.1357 + funding $0.0501 − hedge fees $0.1426 (133 trades); short 0.4191 vs LP 0.4085 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0044 (0.010%, 0.3%/yr) | 0.010% | 0.3% | $45.00 (0.000%) | Hypercore reports 11.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0677 (0.150%, 4.9%/yr) | 0.150% | 4.9% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0594 (0.132%, 4.3%/yr) | 0.132% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 6.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0665 (0.148%, 4.9%/yr) | 0.148% | 4.9% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.26% realised 24h, HyperLend 6.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
