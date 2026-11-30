# Paper book, junior strategies

Marked 2026-11-30T11:57:17Z, 8.80 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.62 | $1.0077 (2.231%, 92.6%/yr) | 1.008% | 41.8% | $46.96 (3.968%) | in range -235650..-233640, 4 ranges, HYPE 65.21 |
| Nest ±20%, own rule | $47.00 | $0.5400 (1.200%, 49.8%/yr) | 4.453% | 184.8% | $46.79 (3.968%) | in range -237550..-233480, 1 range, HYPE 65.21 |
| Project X 0.05% ±10%, own rule | $46.30 | $1.6782 (3.729%, 154.8%/yr) | 2.892% | 120.0% | $46.66 (3.685%) | in range -235680..-233660, 4 ranges, HYPE 65.12 |
| Project X 0.05% ±20%, own rule | $47.22 | $0.8372 (1.860%, 77.2%/yr) | 4.927% | 204.4% | $46.66 (3.685%) | in range -237510..-233440, 1 range, HYPE 65.12 |
| Project X 0.3% ±10%, own rule | $46.59 | $1.9464 (4.325%, 179.5%/yr) | 3.528% | 146.4% | $46.75 (3.889%) | in range -235620..-233580, 4 ranges, HYPE 65.23 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.82 | $0.6821 (1.516%, 62.9%/yr) | -0.395% | -16.4% | $45.00 (0.000%) | LP fees $0.6976 + funding $0.0335 − hedge fees $0.0490 (67 trades); short 0.1887 vs LP 0.2126 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.87 | $1.5331 (3.407%, 141.4%/yr) | -0.287% | -11.9% | $45.00 (0.000%) | LP fees $1.6090 + funding $0.0390 − hedge fees $0.1149 (106 trades); short 0.2363 vs LP 0.2879 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0023 (-0.005%, -0.2%/yr) | -0.005% | -0.2% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0441 (0.098%, 4.1%/yr) | 0.098% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0451 (0.100%, 4.2%/yr) | 0.100% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0449 (0.100%, 4.1%/yr) | 0.100% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.95% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
