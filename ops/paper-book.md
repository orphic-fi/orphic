# Paper book, junior strategies

Marked 2026-12-06T03:59:22Z, 14.46 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.39 | $2.0568 (4.554%, 114.9%/yr) | -6.136% | -154.8% | $45.37 (0.448%) | OUT -237250..-235240, 10 ranges, HYPE 60.95 |
| Nest ±20%, own rule | $43.15 | $1.3721 (3.049%, 76.9%/yr) | -4.118% | -103.9% | $45.20 (0.442%) | in range -237970..-233900, 3 ranges, HYPE 60.95 |
| Project X 0.05% ±10%, own rule | $42.11 | $4.1917 (9.315%, 235.1%/yr) | -6.432% | -162.3% | $45.12 (0.259%) | in range -236620..-234600, 11 ranges, HYPE 60.96 |
| Project X 0.05% ±20%, own rule | $43.86 | $2.1570 (4.793%, 121.0%/yr) | -2.536% | -64.0% | $45.12 (0.259%) | in range -237910..-233850, 3 ranges, HYPE 60.96 |
| Project X 0.3% ±10%, own rule | $43.76 | $5.4910 (12.202%, 307.9%/yr) | -2.748% | -69.4% | $45.21 (0.459%) | in range -236520..-234480, 9 ranges, HYPE 61.08 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.54 | $1.7909 (3.980%, 100.4%/yr) | -1.026% | -25.9% | $45.00 (0.000%) | LP fees $1.8301 + funding $0.0647 − hedge fees $0.1039 (128 trades); short 0.2737 vs LP 0.2587 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.56 | $4.4593 (9.910%, 250.1%/yr) | -0.975% | -24.6% | $45.00 (0.000%) | LP fees $4.6264 + funding $0.0764 − hedge fees $0.2435 (194 trades); short 0.2739 vs LP 0.2457 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0066 (-0.015%, -0.4%/yr) | -0.015% | -0.4% | $45.00 (0.000%) | Hypercore reports 7.1% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0982 (0.218%, 5.5%/yr) | 0.218% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0810 (0.180%, 4.5%/yr) | 0.180% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 8.76% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0988 (0.220%, 5.5%/yr) | 0.220% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 6.59% realised 24h, HyperLend 8.76% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
