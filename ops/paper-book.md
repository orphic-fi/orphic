# Paper book, junior strategies

Marked 2026-12-03T12:20:15Z, 11.81 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $41.82 | $1.8859 (4.176%, 129.0%/yr) | -7.399% | -228.6% | $44.28 (-1.960%) | in range -236260..-234240, 8 ranges, HYPE 58.04 |
| Nest ±20%, own rule | $41.89 | $1.0386 (2.308%, 71.3%/yr) | -6.907% | -213.4% | $44.11 (-1.969%) | in range -237970..-233900, 3 ranges, HYPE 58.04 |
| Project X 0.05% ±10%, own rule | $42.62 | $2.4880 (5.529%, 170.8%/yr) | -5.288% | -163.4% | $44.24 (-1.698%) | in range -236630..-234620, 7 ranges, HYPE 58.59 |
| Project X 0.05% ±20%, own rule | $42.21 | $1.2632 (2.807%, 86.7%/yr) | -6.198% | -191.5% | $44.24 (-1.698%) | in range -237910..-233850, 3 ranges, HYPE 58.59 |
| Project X 0.3% ±10%, own rule | $42.60 | $3.0368 (6.749%, 208.5%/yr) | -5.337% | -164.9% | $44.23 (-1.709%) | in range -236820..-234780, 7 ranges, HYPE 58.45 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.74 | $1.0147 (2.255%, 69.7%/yr) | -0.585% | -18.1% | $45.00 (0.000%) | LP fees $1.0382 + funding $0.0494 − hedge fees $0.0729 (93 trades); short 0.3199 vs LP 0.3114 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.66 | $2.3883 (5.307%, 164.0%/yr) | -0.757% | -23.4% | $45.00 (0.000%) | LP fees $2.4992 + funding $0.0549 − hedge fees $0.1658 (147 trades); short 0.2618 vs LP 0.2922 HYPE; lowest margin 28% of short (maintenance 5.0%); 7 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0062 (0.014%, 0.4%/yr) | 0.014% | 0.4% | $45.00 (0.000%) | Hypercore reports 11.4% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0776 (0.172%, 5.3%/yr) | 0.172% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0633 (0.141%, 4.3%/yr) | 0.141% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.87% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0763 (0.170%, 5.2%/yr) | 0.170% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 11.87% realised 24h, HyperLend 3.87% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
