# Paper book, junior strategies

Marked 2026-11-30T07:58:36Z, 8.63 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.10 | $0.9934 (2.199%, 93.0%/yr) | 2.081% | 88.0% | $47.56 (5.314%) | in range -235650..-233640, 4 ranges, HYPE 66.84 |
| Nest ±20%, own rule | $47.35 | $0.5323 (1.183%, 50.0%/yr) | 5.232% | 221.3% | $47.39 (5.316%) | in range -237550..-233480, 1 range, HYPE 66.84 |
| Project X 0.05% ±10%, own rule | $46.75 | $1.6606 (3.690%, 156.1%/yr) | 3.900% | 164.9% | $47.26 (5.024%) | in range -235680..-233660, 4 ranges, HYPE 66.74 |
| Project X 0.05% ±20%, own rule | $47.59 | $0.8355 (1.857%, 78.5%/yr) | 5.745% | 243.0% | $47.26 (5.024%) | in range -237510..-233440, 1 range, HYPE 66.74 |
| Project X 0.3% ±10%, own rule | $47.03 | $1.9297 (4.288%, 181.4%/yr) | 4.512% | 190.8% | $47.30 (5.121%) | in range -235620..-233580, 4 ranges, HYPE 66.72 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.83 | $0.6805 (1.512%, 64.0%/yr) | -0.380% | -16.1% | $45.00 (0.000%) | LP fees $0.6963 + funding $0.0329 − hedge fees $0.0486 (66 trades); short 0.1761 vs LP 0.1780 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.88 | $1.5194 (3.376%, 142.8%/yr) | -0.258% | -10.9% | $45.00 (0.000%) | LP fees $1.5954 + funding $0.0382 − hedge fees $0.1142 (104 trades); short 0.2132 vs LP 0.2249 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0019 (-0.004%, -0.2%/yr) | -0.004% | -0.2% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0433 (0.096%, 4.1%/yr) | 0.096% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0443 (0.098%, 4.2%/yr) | 0.098% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0441 (0.098%, 4.1%/yr) | 0.098% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.95% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
