# Paper book, junior strategies

Marked 2026-12-02T01:41:10Z, 10.37 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.06 | $1.6579 (3.671%, 129.2%/yr) | 1.987% | 69.9% | $47.69 (5.597%) | in range -234850..-232840, 5 ranges, HYPE 67.18 |
| Nest ±20%, own rule | $46.82 | $0.8857 (1.968%, 69.3%/yr) | 4.054% | 142.7% | $47.52 (5.600%) | in range -235920..-231850, 2 ranges, HYPE 67.18 |
| Project X 0.05% ±10%, own rule | $46.61 | $2.0726 (4.606%, 162.1%/yr) | 3.567% | 125.6% | $47.42 (5.373%) | in range -234910..-232900, 5 ranges, HYPE 67.17 |
| Project X 0.05% ±20%, own rule | $46.86 | $1.0648 (2.366%, 83.3%/yr) | 4.131% | 145.4% | $47.42 (5.373%) | in range -235870..-231810, 2 ranges, HYPE 67.17 |
| Project X 0.3% ±10%, own rule | $46.90 | $2.4680 (5.485%, 193.1%/yr) | 4.213% | 148.3% | $47.48 (5.519%) | in range -234840..-232800, 5 ranges, HYPE 67.20 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8581 (1.907%, 67.1%/yr) | -0.549% | -19.3% | $45.00 (0.000%) | LP fees $0.8835 + funding $0.0385 − hedge fees $0.0639 (87 trades); short 0.3289 vs LP 0.3387 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.98 | $1.9351 (4.300%, 151.4%/yr) | -0.047% | -1.7% | $45.00 (0.000%) | LP fees $2.0284 + funding $0.0449 − hedge fees $0.1382 (128 trades); short 0.3736 vs LP 0.3879 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0001 (0.000%, 0.0%/yr) | 0.000% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0566 (0.126%, 4.4%/yr) | 0.126% | 4.4% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.05 | $0.0542 (0.120%, 4.2%/yr) | 0.120% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.99% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0553 (0.123%, 4.3%/yr) | 0.123% | 4.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 7.93% realised 24h, HyperLend 3.99% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
