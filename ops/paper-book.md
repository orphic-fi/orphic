# Paper book, junior strategies

Marked 2026-11-30T15:18:33Z, 8.94 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.34 | $1.0338 (2.289%, 93.5%/yr) | 0.381% | 15.6% | $46.64 (3.271%) | in range -235650..-233640, 4 ranges, HYPE 64.37 |
| Nest ±20%, own rule | $46.81 | $0.5539 (1.231%, 50.3%/yr) | 4.012% | 163.9% | $46.47 (3.270%) | in range -237550..-233480, 1 range, HYPE 64.37 |
| Project X 0.05% ±10%, own rule | $46.02 | $1.7145 (3.810%, 155.6%/yr) | 2.268% | 92.6% | $46.33 (2.949%) | in range -235680..-233660, 4 ranges, HYPE 64.22 |
| Project X 0.05% ±20%, own rule | $47.00 | $0.8513 (1.892%, 77.3%/yr) | 4.442% | 181.4% | $46.33 (2.949%) | in range -237510..-233440, 1 range, HYPE 64.22 |
| Project X 0.3% ±10%, own rule | $46.27 | $2.0082 (4.463%, 182.3%/yr) | 2.830% | 115.6% | $46.38 (3.056%) | in range -235620..-233580, 4 ranges, HYPE 64.22 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.83 | $0.6933 (1.541%, 62.9%/yr) | -0.376% | -15.4% | $45.00 (0.000%) | LP fees $0.7094 + funding $0.0342 − hedge fees $0.0502 (69 trades); short 0.2308 vs LP 0.2323 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.91 | $1.5821 (3.516%, 143.6%/yr) | -0.201% | -8.2% | $45.00 (0.000%) | LP fees $1.6596 + funding $0.0399 − hedge fees $0.1174 (108 trades); short 0.3222 vs LP 0.3320 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0003 (-0.001%, -0.0%/yr) | -0.001% | -0.0% | $45.00 (0.000%) | Hypercore reports 12.7% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0448 (0.099%, 4.1%/yr) | 0.099% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0457 (0.102%, 4.2%/yr) | 0.102% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.94% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0455 (0.101%, 4.1%/yr) | 0.101% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.91% realised 24h, HyperLend 3.94% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
