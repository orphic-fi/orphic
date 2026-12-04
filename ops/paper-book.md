# Paper book, junior strategies

Marked 2026-12-04T05:38:37Z, 12.53 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.51 | $1.8971 (4.200%, 122.3%/yr) | -3.665% | -106.7% | $45.71 (1.214%) | in range -236260..-234240, 8 ranges, HYPE 61.88 |
| Nest ±20%, own rule | $43.14 | $1.1254 (2.501%, 72.8%/yr) | -4.125% | -120.1% | $45.54 (1.209%) | in range -237970..-233900, 3 ranges, HYPE 61.88 |
| Project X 0.05% ±10%, own rule | $43.20 | $2.9209 (6.491%, 189.0%/yr) | -3.998% | -116.4% | $45.59 (1.307%) | in range -235650..-233630, 8 ranges, HYPE 62.23 |
| Project X 0.05% ±20%, own rule | $43.55 | $1.5094 (3.354%, 97.7%/yr) | -3.220% | -93.8% | $45.59 (1.307%) | in range -237910..-233850, 3 ranges, HYPE 62.23 |
| Project X 0.3% ±10%, own rule | $42.92 | $3.6310 (8.069%, 235.0%/yr) | -4.630% | -134.9% | $45.62 (1.386%) | in range -235620..-233520, 8 ranges, HYPE 62.20 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.2205 (2.712%, 79.0%/yr) | -1.045% | -30.4% | $45.00 (0.000%) | LP fees $1.2563 + funding $0.0492 − hedge fees $0.0851 (107 trades); short 0.2212 vs LP 0.2235 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.32 | $2.8701 (6.378%, 185.7%/yr) | -1.501% | -43.7% | $45.00 (0.000%) | LP fees $3.0084 + funding $0.0559 − hedge fees $0.1941 (160 trades); short 0.4045 vs LP 0.4172 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0138 (0.031%, 0.9%/yr) | 0.031% | 0.9% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0824 (0.183%, 5.3%/yr) | 0.183% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0669 (0.149%, 4.3%/yr) | 0.149% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0811 (0.180%, 5.3%/yr) | 0.180% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 6.80% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
