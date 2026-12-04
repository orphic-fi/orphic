# Paper book, junior strategies

Marked 2026-12-04T22:25:12Z, 13.23 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.64 | $1.9050 (4.218%, 116.3%/yr) | -3.385% | -93.4% | $45.71 (1.209%) | in range -236260..-234240, 8 ranges, HYPE 61.87 |
| Nest ±20%, own rule | $43.20 | $1.1864 (2.636%, 72.7%/yr) | -3.992% | -110.1% | $45.54 (1.205%) | in range -237970..-233900, 3 ranges, HYPE 61.87 |
| Project X 0.05% ±10%, own rule | $43.47 | $3.3034 (7.341%, 202.5%/yr) | -3.397% | -93.7% | $45.50 (1.117%) | in range -235650..-233630, 8 ranges, HYPE 62.00 |
| Project X 0.05% ±20%, own rule | $43.68 | $1.6972 (3.771%, 104.0%/yr) | -2.933% | -80.9% | $45.50 (1.117%) | in range -237910..-233850, 3 ranges, HYPE 62.00 |
| Project X 0.3% ±10%, own rule | $43.37 | $4.1114 (9.136%, 252.0%/yr) | -3.614% | -99.7% | $45.61 (1.347%) | in range -235620..-233520, 8 ranges, HYPE 62.15 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.55 | $1.3849 (3.077%, 84.9%/yr) | -1.010% | -27.9% | $45.00 (0.000%) | LP fees $1.4227 + funding $0.0534 − hedge fees $0.0912 (115 trades); short 0.2261 vs LP 0.2303 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.41 | $3.2682 (7.263%, 200.3%/yr) | -1.315% | -36.3% | $45.00 (0.000%) | LP fees $3.4128 + funding $0.0637 − hedge fees $0.2083 (172 trades); short 0.4256 vs LP 0.4225 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0197 (0.044%, 1.2%/yr) | 0.044% | 1.2% | $45.00 (0.000%) | Hypercore reports 12.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0872 (0.194%, 5.3%/yr) | 0.194% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0703 (0.156%, 4.3%/yr) | 0.156% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.96% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0860 (0.191%, 5.3%/yr) | 0.191% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.74% realised 24h, HyperLend 3.96% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
