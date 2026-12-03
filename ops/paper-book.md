# Paper book, junior strategies

Marked 2026-12-03T19:50:00Z, 12.12 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.59 | $1.8927 (4.191%, 126.2%/yr) | -3.477% | -104.7% | $45.93 (1.700%) | in range -236260..-234240, 8 ranges, HYPE 62.46 |
| Nest ±20%, own rule | $43.25 | $1.0916 (2.426%, 73.0%/yr) | -3.882% | -116.9% | $45.76 (1.697%) | in range -237970..-233900, 3 ranges, HYPE 62.46 |
| Project X 0.05% ±10%, own rule | $43.43 | $2.7484 (6.107%, 183.9%/yr) | -3.496% | -105.2% | $45.91 (2.026%) | in range -235650..-233630, 8 ranges, HYPE 63.11 |
| Project X 0.05% ±20%, own rule | $43.68 | $1.4256 (3.168%, 95.4%/yr) | -2.943% | -88.6% | $45.91 (2.026%) | in range -237910..-233850, 3 ranges, HYPE 63.11 |
| Project X 0.3% ±10%, own rule | $43.02 | $3.3804 (7.512%, 226.1%/yr) | -4.400% | -132.5% | $45.90 (2.005%) | in range -235620..-233520, 8 ranges, HYPE 62.95 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.56 | $1.1509 (2.558%, 77.0%/yr) | -0.981% | -29.5% | $45.00 (0.000%) | LP fees $1.1821 + funding $0.0480 − hedge fees $0.0792 (98 trades); short 0.1598 vs LP 0.2026 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.30 | $2.6672 (5.927%, 178.4%/yr) | -1.560% | -47.0% | $45.00 (0.000%) | LP fees $2.7974 + funding $0.0536 − hedge fees $0.1839 (152 trades); short 0.3017 vs LP 0.3829 HYPE; lowest margin 28% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.01 | $0.0105 (0.023%, 0.7%/yr) | 0.023% | 0.7% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0793 (0.176%, 5.3%/yr) | 0.176% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0648 (0.144%, 4.3%/yr) | 0.144% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.96% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0781 (0.174%, 5.2%/yr) | 0.174% | 5.2% | $45.00 (0.000%) | in felix, 2 moves; Felix 9.18% realised 24h, HyperLend 3.96% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
