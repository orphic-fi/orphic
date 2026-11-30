# Paper book, junior strategies

Marked 2026-11-30T19:56:18Z, 9.13 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.53 | $1.2223 (2.706%, 108.2%/yr) | 0.804% | 32.1% | $46.64 (3.272%) | in range -235650..-233640, 4 ranges, HYPE 64.37 |
| Nest ±20%, own rule | $46.91 | $0.6543 (1.454%, 58.1%/yr) | 4.236% | 169.4% | $46.47 (3.271%) | in range -237550..-233480, 1 range, HYPE 64.37 |
| Project X 0.05% ±10%, own rule | $46.10 | $1.7629 (3.918%, 156.6%/yr) | 2.442% | 97.6% | $46.36 (3.014%) | in range -235680..-233660, 4 ranges, HYPE 64.30 |
| Project X 0.05% ±20%, own rule | $47.04 | $0.8757 (1.946%, 77.8%/yr) | 4.543% | 181.7% | $46.36 (3.014%) | in range -237510..-233440, 1 range, HYPE 64.30 |
| Project X 0.3% ±10%, own rule | $46.33 | $2.0699 (4.600%, 183.9%/yr) | 2.950% | 118.0% | $46.37 (3.040%) | in range -235620..-233580, 4 ranges, HYPE 64.20 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.84 | $0.7120 (1.582%, 63.3%/yr) | -0.352% | -14.1% | $45.00 (0.000%) | LP fees $0.7297 + funding $0.0332 − hedge fees $0.0509 (71 trades); short 0.2277 vs LP 0.2307 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.96 | $1.6313 (3.625%, 144.9%/yr) | -0.091% | -3.7% | $45.00 (0.000%) | LP fees $1.7102 + funding $0.0386 − hedge fees $0.1174 (108 trades); short 0.3222 vs LP 0.3332 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0006 (-0.001%, -0.1%/yr) | -0.001% | -0.1% | $45.00 (0.000%) | Hypercore reports 12.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0456 (0.101%, 4.1%/yr) | 0.101% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0467 (0.104%, 4.1%/yr) | 0.104% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.02% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0465 (0.103%, 4.1%/yr) | 0.103% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.88% realised 24h, HyperLend 4.02% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
