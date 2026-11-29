# Paper book, junior strategies

Marked 2026-11-29T13:39:18Z, 7.87 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.76 | $0.7821 (1.732%, 80.3%/yr) | -0.889% | -41.3% | $46.35 (2.625%) | in range -235650..-233640, 4 ranges, HYPE 63.58 |
| Nest ±20%, own rule | $46.46 | $0.4198 (0.933%, 43.3%/yr) | 3.239% | 150.3% | $46.18 (2.623%) | in range -237550..-233480, 1 range, HYPE 63.58 |
| Project X 0.05% ±10%, own rule | $45.55 | $1.4944 (3.321%, 154.1%/yr) | 1.224% | 56.8% | $46.09 (2.429%) | in range -235680..-233660, 4 ranges, HYPE 63.59 |
| Project X 0.05% ±20%, own rule | $46.71 | $0.7392 (1.643%, 76.2%/yr) | 3.799% | 176.3% | $46.09 (2.429%) | in range -237510..-233440, 1 range, HYPE 63.59 |
| Project X 0.3% ±10%, own rule | $45.76 | $1.6893 (3.754%, 174.2%/yr) | 1.692% | 78.5% | $46.20 (2.668%) | in range -235620..-233580, 4 ranges, HYPE 63.75 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.91 | $0.6045 (1.343%, 62.3%/yr) | -0.206% | -9.6% | $45.00 (0.000%) | LP fees $0.6160 + funding $0.0298 − hedge fees $0.0414 (54 trades); short 0.2653 vs LP 0.2456 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.94 | $1.3326 (2.961%, 137.4%/yr) | -0.128% | -6.0% | $45.00 (0.000%) | LP fees $1.3986 + funding $0.0340 − hedge fees $0.1001 (91 trades); short 0.4004 vs LP 0.3507 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0020 (0.005%, 0.2%/yr) | 0.005% | 0.2% | $45.00 (0.000%) | Hypercore reports 13.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0395 (0.088%, 4.1%/yr) | 0.088% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0407 (0.090%, 4.2%/yr) | 0.090% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.91% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0405 (0.090%, 4.2%/yr) | 0.090% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.08% realised 24h, HyperLend 3.91% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
