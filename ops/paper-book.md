# Paper book, junior strategies

Marked 2026-12-02T11:08:26Z, 10.76 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $45.57 | $1.7252 (3.820%, 129.5%/yr) | 0.902% | 30.6% | $47.29 (4.704%) | in range -234850..-232840, 5 ranges, HYPE 66.10 |
| Nest ±20%, own rule | $46.38 | $0.9212 (2.047%, 69.4%/yr) | 3.064% | 103.9% | $47.12 (4.705%) | in range -235920..-231850, 2 ranges, HYPE 66.10 |
| Project X 0.05% ±10%, own rule | $46.26 | $2.1156 (4.701%, 159.5%/yr) | 2.809% | 95.3% | $47.13 (4.729%) | in range -234910..-232900, 5 ranges, HYPE 66.38 |
| Project X 0.05% ±20%, own rule | $46.53 | $1.0860 (2.413%, 81.8%/yr) | 3.399% | 115.3% | $47.13 (4.729%) | in range -235870..-231810, 2 ranges, HYPE 66.38 |
| Project X 0.3% ±10%, own rule | $46.44 | $2.5225 (5.606%, 190.1%/yr) | 3.202% | 108.6% | $47.12 (4.711%) | in range -234840..-232800, 5 ranges, HYPE 66.22 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.76 | $0.8766 (1.948%, 66.1%/yr) | -0.524% | -17.8% | $45.00 (0.000%) | LP fees $0.8998 + funding $0.0413 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3538 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $45.01 | $1.9789 (4.398%, 149.1%/yr) | 0.016% | 0.5% | $45.00 (0.000%) | LP fees $2.0708 + funding $0.0480 − hedge fees $0.1399 (130 trades); short 0.4294 vs LP 0.4271 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0004 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0623 (0.138%, 4.7%/yr) | 0.138% | 4.7% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0566 (0.126%, 4.3%/yr) | 0.126% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 5.14% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0611 (0.136%, 4.6%/yr) | 0.136% | 4.6% | $45.00 (0.000%) | in felix, 2 moves; Felix 10.07% realised 24h, HyperLend 5.14% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
