# Paper book, junior strategies

Marked 2026-12-05T19:20:33Z, 14.10 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.03 | $2.0522 (4.544%, 117.6%/yr) | -6.940% | -179.6% | $44.30 (-1.914%) | in range -237250..-235240, 10 ranges, HYPE 58.09 |
| Nest ±20%, own rule | $42.22 | $1.3455 (2.990%, 77.4%/yr) | -6.181% | -160.0% | $44.13 (-1.923%) | in range -237970..-233900, 3 ranges, HYPE 58.09 |
| Project X 0.05% ±10%, own rule | $41.27 | $4.0483 (8.996%, 232.8%/yr) | -8.285% | -214.4% | $44.08 (-2.041%) | in range -237380..-235360, 10 ranges, HYPE 58.17 |
| Project X 0.05% ±20%, own rule | $42.87 | $2.0666 (4.592%, 118.9%/yr) | -4.743% | -122.7% | $44.08 (-2.041%) | in range -237910..-233850, 3 ranges, HYPE 58.17 |
| Project X 0.3% ±10%, own rule | $42.61 | $5.3042 (11.787%, 305.0%/yr) | -5.301% | -137.2% | $44.17 (-1.840%) | in range -236520..-234480, 9 ranges, HYPE 58.29 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.52 | $1.7112 (3.803%, 98.4%/yr) | -1.073% | -27.8% | $45.00 (0.000%) | LP fees $1.7499 + funding $0.0629 − hedge fees $0.1016 (125 trades); short 0.3006 vs LP 0.3282 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.52 | $4.2974 (9.550%, 247.1%/yr) | -1.073% | -27.8% | $45.00 (0.000%) | LP fees $4.4620 + funding $0.0744 − hedge fees $0.2390 (191 trades); short 0.3421 vs LP 0.3835 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0091 (-0.020%, -0.5%/yr) | -0.020% | -0.5% | $45.00 (0.000%) | Hypercore reports 9.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0960 (0.213%, 5.5%/yr) | 0.213% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0775 (0.172%, 4.5%/yr) | 0.172% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 9.19% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0953 (0.212%, 5.5%/yr) | 0.212% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.78% realised 24h, HyperLend 9.19% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
