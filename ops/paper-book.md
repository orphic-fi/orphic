# Paper book, junior strategies

Marked 2026-11-29T06:43:17Z, 7.58 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $44.50 | $0.7504 (1.662%, 80.0%/yr) | -1.471% | -70.9% | $46.15 (2.192%) | in range -235650..-233640, 4 ranges, HYPE 63.06 |
| Nest ±20%, own rule | $46.29 | $0.4029 (0.895%, 43.1%/yr) | 2.864% | 137.9% | $45.99 (2.190%) | in range -237550..-233480, 1 range, HYPE 63.06 |
| Project X 0.05% ±10%, own rule | $45.26 | $1.4399 (3.200%, 154.1%/yr) | 0.568% | 27.3% | $45.88 (1.964%) | in range -235680..-233660, 4 ranges, HYPE 63.03 |
| Project X 0.05% ±20%, own rule | $46.51 | $0.7097 (1.577%, 76.0%/yr) | 3.363% | 162.0% | $45.88 (1.964%) | in range -237510..-233440, 1 range, HYPE 63.03 |
| Project X 0.3% ±10%, own rule | $45.40 | $1.6039 (3.564%, 171.7%/yr) | 0.882% | 42.5% | $45.97 (2.146%) | in range -235620..-233580, 4 ranges, HYPE 63.12 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.94 | $0.5806 (1.290%, 62.1%/yr) | -0.131% | -6.3% | $45.00 (0.000%) | LP fees $0.5914 + funding $0.0284 − hedge fees $0.0392 (51 trades); short 0.2520 vs LP 0.2582 HYPE; lowest margin 35% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.99 | $1.2646 (2.810%, 135.4%/yr) | -0.030% | -1.5% | $45.00 (0.000%) | LP fees $1.3287 + funding $0.0318 − hedge fees $0.0959 (88 trades); short 0.3743 vs LP 0.3783 HYPE; lowest margin 30% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0008 (-0.002%, -0.1%/yr) | -0.002% | -0.1% | $45.00 (0.000%) | Hypercore reports 13.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0381 (0.085%, 4.1%/yr) | 0.085% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0393 (0.087%, 4.2%/yr) | 0.087% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0391 (0.087%, 4.2%/yr) | 0.087% | 4.2% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 4.15% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
