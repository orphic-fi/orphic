# Paper book, junior strategies

Marked 2026-12-02T17:54:40Z, 11.04 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.72 | $1.7695 (3.918%, 129.5%/yr) | 1.237% | 40.9% | $47.36 (4.866%) | in range -234850..-232840, 5 ranges, HYPE 66.30 |
| Nest ±20%, own rule | $46.49 | $0.9446 (2.099%, 69.4%/yr) | 3.314% | 109.5% | $47.19 (4.867%) | in range -235920..-231850, 2 ranges, HYPE 66.30 |
| Project X 0.05% ±10%, own rule | $46.32 | $2.1672 (4.816%, 159.2%/yr) | 2.924% | 96.6% | $47.13 (4.729%) | in range -234910..-232900, 5 ranges, HYPE 66.38 |
| Project X 0.05% ±20%, own rule | $46.55 | $1.1112 (2.469%, 81.6%/yr) | 3.455% | 114.2% | $47.13 (4.729%) | in range -235870..-231810, 2 ranges, HYPE 66.38 |
| Project X 0.3% ±10%, own rule | $46.59 | $2.5937 (5.764%, 190.5%/yr) | 3.536% | 116.8% | $47.17 (4.831%) | in range -234840..-232800, 5 ranges, HYPE 66.37 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.79 | $0.8972 (1.994%, 65.9%/yr) | -0.478% | -15.8% | $45.00 (0.000%) | LP fees $0.9192 + funding $0.0425 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3539 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.02 | $2.0331 (4.518%, 149.3%/yr) | 0.054% | 1.8% | $45.00 (0.000%) | LP fees $2.1263 + funding $0.0494 − hedge fees $0.1426 (133 trades); short 0.4191 vs LP 0.4217 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0018 (-0.004%, -0.1%/yr) | -0.004% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.07 | $0.0666 (0.148%, 4.9%/yr) | 0.148% | 4.9% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0589 (0.131%, 4.3%/yr) | 0.131% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 8.28% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.07 | $0.0653 (0.145%, 4.8%/yr) | 0.145% | 4.8% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.78% realised 24h, HyperLend 8.28% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
