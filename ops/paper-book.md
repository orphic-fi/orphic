# Paper book, junior strategies

Marked 2026-12-01T02:51:14Z, 9.42 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $47.03 | $1.4329 (3.173%, 123.0%/yr) | 4.139% | 160.4% | $48.41 (7.180%) | in range -235650..-233640, 4 ranges, HYPE 69.10 |
| Nest ±20%, own rule | $47.98 | $0.7665 (1.703%, 66.0%/yr) | 6.613% | 256.3% | $48.23 (7.185%) | in range -237550..-233480, 1 range, HYPE 69.10 |
| Project X 0.05% ±10%, own rule | $47.43 | $1.8605 (4.134%, 160.3%/yr) | 5.398% | 209.2% | $48.21 (7.139%) | in range -235680..-233660, 4 ranges, HYPE 69.31 |
| Project X 0.05% ±20%, own rule | $48.15 | $0.9460 (2.102%, 81.5%/yr) | 6.993% | 271.0% | $48.21 (7.139%) | in range -237510..-233440, 1 range, HYPE 69.31 |
| Project X 0.3% ±10%, own rule | $47.81 | $2.2027 (4.895%, 189.7%/yr) | 6.245% | 242.1% | $48.20 (7.117%) | in range -235620..-233580, 4 ranges, HYPE 69.13 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.76 | $0.7689 (1.709%, 66.2%/yr) | -0.533% | -20.6% | $45.00 (0.000%) | LP fees $0.7884 + funding $0.0343 − hedge fees $0.0538 (76 trades); short 0.1748 vs LP 0.1266 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.86 | $1.7353 (3.856%, 149.5%/yr) | -0.322% | -12.5% | $45.00 (0.000%) | LP fees $1.8188 + funding $0.0400 − hedge fees $0.1236 (115 trades); short 0.2153 vs LP 0.1291 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0012 (-0.003%, -0.1%/yr) | -0.003% | -0.1% | $45.00 (0.000%) | Hypercore reports 11.0% APR trailing; 4-day exit |
| Felix USDC, hold | $45.05 | $0.0470 (0.104%, 4.0%/yr) | 0.104% | 4.0% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0481 (0.107%, 4.1%/yr) | 0.107% | 4.1% | $45.00 (0.000%) | liquidity index; supply APY now 4.17% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0479 (0.107%, 4.1%/yr) | 0.107% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.81% realised 24h, HyperLend 4.17% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
