# Paper book, junior strategies

Marked 2026-12-05T01:54:56Z, 13.38 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.16 | $1.9117 (4.233%, 115.5%/yr) | -6.645% | -181.3% | $44.22 (-2.092%) | in range -236650..-234640, 9 ranges, HYPE 57.88 |
| Nest ±20%, own rule | $42.03 | $1.2383 (2.752%, 75.1%/yr) | -6.591% | -179.8% | $44.05 (-2.101%) | in range -237970..-233900, 3 ranges, HYPE 57.88 |
| Project X 0.05% ±10%, own rule | mark failed | | | | | |
| Project X 0.05% ±20%, own rule | $42.55 | $1.8019 (4.004%, 109.3%/yr) | -5.452% | -148.8% | $44.03 (-2.164%) | in range -237910..-233850, 3 ranges, HYPE 58.02 |
| Project X 0.3% ±10%, own rule | $41.79 | $4.5437 (10.097%, 275.5%/yr) | -7.139% | -194.8% | $44.11 (-1.968%) | in range -236520..-234480, 9 ranges, HYPE 58.14 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.58 | $1.4772 (3.283%, 89.6%/yr) | -0.935% | -25.5% | $45.00 (0.000%) | LP fees $1.5155 + funding $0.0548 − hedge fees $0.0930 (117 trades); short 0.2914 vs LP 0.3301 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.47 | $3.6412 (8.091%, 220.8%/yr) | -1.176% | -32.1% | $45.00 (0.000%) | LP fees $3.7925 + funding $0.0650 − hedge fees $0.2164 (176 trades); short 0.3138 vs LP 0.3857 HYPE; lowest margin 27% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.98 | $-0.0226 (-0.050%, -1.4%/yr) | -0.050% | -1.4% | $45.00 (0.000%) | Hypercore reports 8.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0890 (0.198%, 5.4%/yr) | 0.198% | 5.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0711 (0.158%, 4.3%/yr) | 0.158% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.52% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0878 (0.195%, 5.3%/yr) | 0.195% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.42% realised 24h, HyperLend 5.52% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Errors this mark: px05_10: Invalid parameters were provided to the RPC method.
Double check you have provided the correct parameters.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
