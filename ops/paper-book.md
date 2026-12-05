# Paper book, junior strategies

Marked 2026-12-05T08:39:50Z, 13.66 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.61 | $1.9738 (4.370%, 116.8%/yr) | -5.654% | -151.1% | $44.64 (-1.152%) | in range -236650..-234640, 9 ranges, HYPE 59.01 |
| Nest ±20%, own rule | $42.46 | $1.2737 (2.830%, 75.6%/yr) | -5.638% | -150.6% | $44.48 (-1.160%) | in range -237970..-233900, 3 ranges, HYPE 59.01 |
| Project X 0.05% ±10%, own rule | $42.40 | $3.6896 (8.199%, 219.1%/yr) | -5.784% | -154.6% | $44.50 (-1.100%) | in range -236510..-234500, 9 ranges, HYPE 59.31 |
| Project X 0.05% ±20%, own rule | $43.08 | $1.8830 (4.185%, 111.8%/yr) | -4.271% | -114.1% | $44.50 (-1.100%) | in range -237910..-233850, 3 ranges, HYPE 59.31 |
| Project X 0.3% ±10%, own rule | $42.48 | $4.7591 (10.576%, 282.6%/yr) | -5.608% | -149.9% | $44.55 (-0.991%) | in range -236520..-234480, 9 ranges, HYPE 59.32 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | mark failed | | | | | |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | mark failed | | | | | |
| HLP (Hypercore vault) | mark failed | | | | | |
| Felix USDC, hold | $45.09 | $0.0918 (0.204%, 5.5%/yr) | 0.204% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0728 (0.162%, 4.3%/yr) | 0.162% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 9.69% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.09 | $0.0906 (0.201%, 5.4%/yr) | 0.201% | 5.4% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 6.76% realised 24h, HyperLend 9.69% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Errors this mark: px05_20h: Unexpected token '<', "<html>
<h"... is not valid JSON; px30_10h: Unexpected token '<', "<html>
<h"... is not valid JSON; hlp: Unexpected token '<', "<html>
<h"... is not valid JSON

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
