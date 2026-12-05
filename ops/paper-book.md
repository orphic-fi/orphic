# Paper book, junior strategies

Marked 2026-12-05T00:25:20Z, 13.32 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.51 | $1.9105 (4.230%, 116.0%/yr) | -3.663% | -100.4% | $45.44 (0.619%) | in range -236260..-234240, 8 ranges, HYPE 61.16 |
| Nest ±20%, own rule | $43.06 | $1.2292 (2.731%, 74.9%/yr) | -4.310% | -118.2% | $45.28 (0.613%) | in range -237970..-233900, 3 ranges, HYPE 61.16 |
| Project X 0.05% ±10%, own rule | $42.85 | $3.4708 (7.713%, 211.4%/yr) | -4.774% | -130.9% | $45.33 (0.728%) | in range -236510..-234500, 9 ranges, HYPE 61.53 |
| Project X 0.05% ±20%, own rule | $43.64 | $1.7837 (3.964%, 108.7%/yr) | -3.016% | -82.7% | $45.33 (0.728%) | in range -237910..-233850, 3 ranges, HYPE 61.53 |
| Project X 0.3% ±10%, own rule | $42.81 | $4.4565 (9.903%, 271.5%/yr) | -4.867% | -133.4% | $45.32 (0.717%) | in range -236520..-234480, 9 ranges, HYPE 61.39 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.61 | $1.4616 (3.248%, 89.0%/yr) | -0.872% | -23.9% | $45.00 (0.000%) | LP fees $1.4994 + funding $0.0542 − hedge fees $0.0919 (116 trades); short 0.2520 vs LP 0.2421 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.53 | $3.5664 (7.925%, 217.2%/yr) | -1.054% | -28.9% | $45.00 (0.000%) | LP fees $3.7158 + funding $0.0645 − hedge fees $0.2139 (175 trades); short 0.2203 vs LP 0.2230 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0221 (-0.049%, -1.3%/yr) | -0.049% | -1.3% | $45.00 (0.000%) | Hypercore reports 8.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0881 (0.196%, 5.4%/yr) | 0.196% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0707 (0.157%, 4.3%/yr) | 0.157% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 4.48% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0868 (0.193%, 5.3%/yr) | 0.193% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.02% realised 24h, HyperLend 4.48% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
