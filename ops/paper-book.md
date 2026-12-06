# Paper book, junior strategies

Marked 2026-12-06T01:41:59Z, 14.37 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.22 | $2.0559 (4.552%, 115.6%/yr) | -6.526% | -165.8% | $44.63 (-1.178%) | in range -237250..-235240, 10 ranges, HYPE 58.98 |
| Nest ±20%, own rule | $42.54 | $1.3632 (3.029%, 77.0%/yr) | -5.462% | -138.7% | $44.47 (-1.186%) | in range -237970..-233900, 3 ranges, HYPE 58.98 |
| Project X 0.05% ±10%, own rule | $41.45 | $4.1220 (9.160%, 232.7%/yr) | -7.894% | -200.5% | $44.37 (-1.397%) | in range -236620..-234600, 11 ranges, HYPE 58.95 |
| Project X 0.05% ±20%, own rule | $43.18 | $2.1082 (4.685%, 119.0%/yr) | -4.039% | -102.6% | $44.37 (-1.397%) | in range -237910..-233850, 3 ranges, HYPE 58.95 |
| Project X 0.3% ±10%, own rule | $43.05 | $5.4116 (12.026%, 305.5%/yr) | -4.340% | -110.2% | $44.47 (-1.171%) | in range -236520..-234480, 9 ranges, HYPE 59.10 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.7482 (3.885%, 98.7%/yr) | -1.019% | -25.9% | $45.00 (0.000%) | LP fees $1.7868 + funding $0.0642 − hedge fees $0.1029 (127 trades); short 0.3114 vs LP 0.3083 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.58 | $4.3909 (9.758%, 247.9%/yr) | -0.939% | -23.9% | $45.00 (0.000%) | LP fees $4.5565 + funding $0.0759 − hedge fees $0.2414 (193 trades); short 0.3491 vs LP 0.3428 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0072 (-0.016%, -0.4%/yr) | -0.016% | -0.4% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0976 (0.217%, 5.5%/yr) | 0.217% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0802 (0.178%, 4.5%/yr) | 0.178% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 7.39% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0979 (0.218%, 5.5%/yr) | 0.218% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.07% realised 24h, HyperLend 7.39% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
