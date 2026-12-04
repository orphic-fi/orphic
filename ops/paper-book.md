# Paper book, junior strategies

Marked 2026-12-04T03:38:32Z, 12.45 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.89 | $1.8965 (4.199%, 123.1%/yr) | -2.823% | -82.8% | $46.33 (2.582%) | in range -236260..-234240, 8 ranges, HYPE 63.53 |
| Nest ±20%, own rule | $43.52 | $1.1208 (2.491%, 73.0%/yr) | -3.293% | -96.5% | $46.16 (2.580%) | in range -237970..-233900, 3 ranges, HYPE 63.53 |
| Project X 0.05% ±10%, own rule | $43.95 | $2.9033 (6.452%, 189.2%/yr) | -2.326% | -68.2% | $46.25 (2.773%) | in range -235650..-233630, 8 ranges, HYPE 64.01 |
| Project X 0.05% ±20%, own rule | $43.95 | $1.5029 (3.340%, 97.9%/yr) | -2.337% | -68.5% | $46.25 (2.773%) | in range -237910..-233850, 3 ranges, HYPE 64.01 |
| Project X 0.3% ±10%, own rule | $43.74 | $3.6130 (8.029%, 235.4%/yr) | -2.806% | -82.3% | $46.33 (2.947%) | in range -235620..-233520, 8 ranges, HYPE 64.09 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.2155 (2.701%, 79.2%/yr) | -1.028% | -30.1% | $45.00 (0.000%) | LP fees $1.2506 + funding $0.0489 − hedge fees $0.0840 (105 trades); short 0.1842 vs LP 0.1825 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.35 | $2.8561 (6.347%, 186.1%/yr) | -1.446% | -42.4% | $45.00 (0.000%) | LP fees $2.9932 + funding $0.0554 − hedge fees $0.1924 (159 trades); short 0.3439 vs LP 0.3360 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0137 (0.030%, 0.9%/yr) | 0.030% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0817 (0.181%, 5.3%/yr) | 0.181% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0665 (0.148%, 4.3%/yr) | 0.148% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0804 (0.179%, 5.2%/yr) | 0.179% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 7.21% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
