# Paper book, junior strategies

Marked 2026-12-05T02:38:07Z, 13.41 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.02 | $1.9364 (4.287%, 116.7%/yr) | -6.964% | -189.6% | $44.05 (-2.468%) | in range -236650..-234640, 9 ranges, HYPE 57.42 |
| Nest ±20%, own rule | $41.88 | $1.2524 (2.783%, 75.8%/yr) | -6.933% | -188.7% | $43.89 (-2.478%) | in range -237970..-233900, 3 ranges, HYPE 57.42 |
| Project X 0.05% ±10%, own rule | $41.61 | $3.5724 (7.939%, 216.1%/yr) | -7.525% | -204.9% | $43.91 (-2.426%) | in range -236510..-234500, 9 ranges, HYPE 57.71 |
| Project X 0.05% ±20%, own rule | $42.45 | $1.8195 (4.043%, 110.1%/yr) | -5.676% | -154.5% | $43.91 (-2.426%) | in range -237910..-233850, 3 ranges, HYPE 57.71 |
| Project X 0.3% ±10%, own rule | $41.59 | $4.6021 (10.227%, 278.4%/yr) | -7.576% | -206.3% | $43.90 (-2.435%) | in range -236520..-234480, 9 ranges, HYPE 57.57 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.60 | $1.4930 (3.318%, 90.3%/yr) | -0.896% | -24.4% | $45.00 (0.000%) | LP fees $1.5311 + funding $0.0559 − hedge fees $0.0940 (118 trades); short 0.3285 vs LP 0.3385 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.51 | $3.6918 (8.204%, 223.3%/yr) | -1.092% | -29.7% | $45.00 (0.000%) | LP fees $3.8439 + funding $0.0663 − hedge fees $0.2184 (177 trades); short 0.3925 vs LP 0.4157 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0210 (-0.047%, -1.3%/yr) | -0.047% | -1.3% | $45.00 (0.000%) | Hypercore reports 8.9% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0894 (0.199%, 5.4%/yr) | 0.199% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0713 (0.158%, 4.3%/yr) | 0.158% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.64% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0882 (0.196%, 5.3%/yr) | 0.196% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.59% realised 24h, HyperLend 5.64% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
