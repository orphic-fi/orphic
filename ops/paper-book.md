# Paper book, junior strategies

Marked 2026-12-04T20:09:55Z, 13.14 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.68 | $1.9037 (4.215%, 117.1%/yr) | -3.287% | -91.3% | $45.80 (1.404%) | in range -236260..-234240, 8 ranges, HYPE 62.11 |
| Nest ±20%, own rule | $43.25 | $1.1766 (2.615%, 72.6%/yr) | -3.884% | -107.9% | $45.63 (1.400%) | in range -237970..-233900, 3 ranges, HYPE 62.11 |
| Project X 0.05% ±10%, own rule | $43.56 | $3.2373 (7.194%, 199.9%/yr) | -3.203% | -89.0% | $45.62 (1.378%) | in range -235650..-233630, 8 ranges, HYPE 62.32 |
| Project X 0.05% ±20%, own rule | $43.73 | $1.6651 (3.700%, 102.8%/yr) | -2.826% | -78.5% | $45.62 (1.378%) | in range -237910..-233850, 3 ranges, HYPE 62.32 |
| Project X 0.3% ±10%, own rule | $43.31 | $4.0237 (8.942%, 248.4%/yr) | -3.761% | -104.5% | $45.62 (1.384%) | in range -235620..-233520, 8 ranges, HYPE 62.19 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.3575 (3.017%, 83.8%/yr) | -1.014% | -28.2% | $45.00 (0.000%) | LP fees $1.3943 + funding $0.0531 − hedge fees $0.0898 (113 trades); short 0.2236 vs LP 0.2226 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.39 | $3.1964 (7.103%, 197.3%/yr) | -1.360% | -37.8% | $45.00 (0.000%) | LP fees $3.3389 + funding $0.0631 − hedge fees $0.2056 (170 trades); short 0.4110 vs LP 0.4199 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0179 (0.040%, 1.1%/yr) | 0.040% | 1.1% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.09 | $0.0866 (0.192%, 5.3%/yr) | 0.192% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0698 (0.155%, 4.3%/yr) | 0.155% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.88% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0854 (0.190%, 5.3%/yr) | 0.190% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.81% realised 24h, HyperLend 3.88% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
