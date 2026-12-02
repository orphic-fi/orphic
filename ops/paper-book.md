# Paper book, junior strategies

Marked 2026-12-02T05:39:00Z, 10.53 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.00 | $1.6883 (3.738%, 129.5%/yr) | 1.855% | 64.3% | $47.62 (5.446%) | in range -234850..-232840, 5 ranges, HYPE 67.00 |
| Nest ±20%, own rule | $46.76 | $0.9018 (2.004%, 69.4%/yr) | 3.913% | 135.6% | $47.45 (5.448%) | in range -235920..-231850, 2 ranges, HYPE 67.00 |
| Project X 0.05% ±10%, own rule | $46.66 | $2.0934 (4.652%, 161.2%/yr) | 3.681% | 127.5% | $47.44 (5.426%) | in range -234910..-232900, 5 ranges, HYPE 67.23 |
| Project X 0.05% ±20%, own rule | $46.90 | $1.0750 (2.389%, 82.8%/yr) | 4.217% | 146.1% | $47.44 (5.426%) | in range -235870..-231810, 2 ranges, HYPE 67.23 |
| Project X 0.3% ±10%, own rule | $46.93 | $2.4904 (5.534%, 191.8%/yr) | 4.283% | 148.4% | $47.49 (5.534%) | in range -234840..-232800, 5 ranges, HYPE 67.22 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.75 | $0.8666 (1.926%, 66.7%/yr) | -0.550% | -19.0% | $45.00 (0.000%) | LP fees $0.8913 + funding $0.0397 − hedge fees $0.0644 (88 trades); short 0.3471 vs LP 0.3376 HYPE; lowest margin 34% of short (maintenance 5.0%); 2 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.99 | $1.9529 (4.340%, 150.4%/yr) | -0.028% | -1.0% | $45.00 (0.000%) | LP fees $2.0458 + funding $0.0462 − hedge fees $0.1391 (129 trades); short 0.4011 vs LP 0.3873 HYPE; lowest margin 28% of short (maintenance 5.0%); 5 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $0.0005 (0.001%, 0.0%/yr) | 0.001% | 0.0% | $45.00 (0.000%) | Hypercore reports 11.8% APR trailing; 4-day exit |
| Felix USDC, hold | $45.06 | $0.0592 (0.131%, 4.6%/yr) | 0.131% | 4.6% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.06 | $0.0551 (0.122%, 4.2%/yr) | 0.122% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 5.10% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.06 | $0.0579 (0.129%, 4.5%/yr) | 0.129% | 4.5% | $45.00 (0.000%) | in felix, 2 moves; Felix 9.39% realised 24h, HyperLend 5.10% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
