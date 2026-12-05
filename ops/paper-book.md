# Paper book, junior strategies

Marked 2026-12-05T22:53:45Z, 14.25 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.21 | $2.0548 (4.550%, 116.5%/yr) | -6.542% | -167.5% | $44.64 (-1.160%) | in range -237250..-235240, 10 ranges, HYPE 59.00 |
| Nest ±20%, own rule | $42.54 | $1.3582 (3.018%, 77.3%/yr) | -5.457% | -139.8% | $44.47 (-1.168%) | in range -237970..-233900, 3 ranges, HYPE 59.00 |
| Project X 0.05% ±10%, own rule | $41.47 | $4.0970 (9.104%, 233.2%/yr) | -7.835% | -200.7% | $44.43 (-1.274%) | in range -236620..-234600, 11 ranges, HYPE 59.10 |
| Project X 0.05% ±20%, own rule | $43.22 | $2.0968 (4.659%, 119.3%/yr) | -3.952% | -101.2% | $44.43 (-1.274%) | in range -237910..-233850, 3 ranges, HYPE 59.10 |
| Project X 0.3% ±10%, own rule | $43.02 | $5.3778 (11.951%, 306.1%/yr) | -4.389% | -112.4% | $44.48 (-1.147%) | in range -236520..-234480, 9 ranges, HYPE 59.13 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.7381 (3.862%, 98.9%/yr) | -1.028% | -26.3% | $45.00 (0.000%) | LP fees $1.7767 + funding $0.0636 − hedge fees $0.1021 (126 trades); short 0.2826 vs LP 0.3044 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.56 | $4.3618 (9.693%, 248.2%/yr) | -0.988% | -25.3% | $45.00 (0.000%) | LP fees $4.5268 + funding $0.0751 − hedge fees $0.2401 (192 trades); short 0.2996 vs LP 0.3410 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0072 (-0.016%, -0.4%/yr) | -0.016% | -0.4% | $45.00 (0.000%) | Hypercore reports 9.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0969 (0.215%, 5.5%/yr) | 0.215% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0791 (0.176%, 4.5%/yr) | 0.176% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 8.08% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0969 (0.215%, 5.5%/yr) | 0.215% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.78% realised 24h, HyperLend 8.08% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
