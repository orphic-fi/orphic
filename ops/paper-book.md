# Paper book, junior strategies

Marked 2026-12-05T19:51:15Z, 14.13 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.05 | $2.0524 (4.544%, 117.4%/yr) | -6.899% | -178.3% | $44.33 (-1.844%) | in range -237250..-235240, 10 ranges, HYPE 58.18 |
| Nest ±20%, own rule | $42.25 | $1.3465 (2.992%, 77.3%/yr) | -6.111% | -157.9% | $44.17 (-1.853%) | in range -237970..-233900, 3 ranges, HYPE 58.18 |
| Project X 0.05% ±10%, own rule | $41.30 | $4.0568 (9.015%, 233.0%/yr) | -8.218% | -212.3% | $44.14 (-1.916%) | in range -237380..-235360, 10 ranges, HYPE 58.32 |
| Project X 0.05% ±20%, own rule | $42.93 | $2.0717 (4.604%, 119.0%/yr) | -4.609% | -119.1% | $44.14 (-1.916%) | in range -237910..-233850, 3 ranges, HYPE 58.32 |
| Project X 0.3% ±10%, own rule | $42.65 | $5.3168 (11.815%, 305.3%/yr) | -5.216% | -134.8% | $44.19 (-1.790%) | in range -236520..-234480, 9 ranges, HYPE 58.35 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.52 | $1.7158 (3.813%, 98.5%/yr) | -1.056% | -27.3% | $45.00 (0.000%) | LP fees $1.7545 + funding $0.0629 − hedge fees $0.1016 (125 trades); short 0.3006 vs LP 0.3243 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.53 | $4.3084 (9.574%, 247.4%/yr) | -1.044% | -27.0% | $45.00 (0.000%) | LP fees $4.4731 + funding $0.0744 − hedge fees $0.2390 (191 trades); short 0.3421 vs LP 0.3805 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0088 (-0.020%, -0.5%/yr) | -0.020% | -0.5% | $45.00 (0.000%) | Hypercore reports 9.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0961 (0.214%, 5.5%/yr) | 0.214% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0777 (0.173%, 4.5%/yr) | 0.173% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 9.16% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0955 (0.212%, 5.5%/yr) | 0.212% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.78% realised 24h, HyperLend 9.16% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
