# Paper book, junior strategies

Marked 2026-12-02T01:03:07Z, 10.34 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.17 | $1.6547 (3.664%, 129.3%/yr) | 2.226% | 78.6% | $47.78 (5.786%) | in range -234850..-232840, 5 ranges, HYPE 67.41 |
| Nest ±20%, own rule | $46.92 | $0.8840 (1.964%, 69.3%/yr) | 4.268% | 150.7% | $47.61 (5.789%) | in range -235920..-231850, 2 ranges, HYPE 67.41 |
| Project X 0.05% ±10%, own rule | $46.72 | $2.0707 (4.602%, 162.4%/yr) | 3.827% | 135.1% | $47.51 (5.583%) | in range -234910..-232900, 5 ranges, HYPE 67.42 |
| Project X 0.05% ±20%, own rule | $46.97 | $1.0639 (2.364%, 83.4%/yr) | 4.376% | 154.5% | $47.51 (5.583%) | in range -235870..-231810, 2 ranges, HYPE 67.42 |
| Project X 0.3% ±10%, own rule | $46.94 | $2.4670 (5.482%, 193.5%/yr) | 4.303% | 151.9% | $47.51 (5.588%) | in range -234840..-232800, 5 ranges, HYPE 67.28 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8574 (1.905%, 67.2%/yr) | -0.547% | -19.3% | $45.00 (0.000%) | LP fees $0.8828 + funding $0.0385 − hedge fees $0.0639 (87 trades); short 0.3289 vs LP 0.3339 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.98 | $1.9343 (4.298%, 151.7%/yr) | -0.047% | -1.7% | $45.00 (0.000%) | LP fees $2.0276 + funding $0.0449 − hedge fees $0.1382 (128 trades); short 0.3736 vs LP 0.3846 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0001 (0.000%, 0.0%/yr) | 0.000% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0562 (0.125%, 4.4%/yr) | 0.125% | 4.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0541 (0.120%, 4.2%/yr) | 0.120% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.95% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.05 | $0.0550 (0.122%, 4.3%/yr) | 0.122% | 4.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 7.76% realised 24h, HyperLend 3.95% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
