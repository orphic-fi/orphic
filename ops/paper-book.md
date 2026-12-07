# Paper book, junior strategies

Marked 2026-12-07T02:22:23Z, 15.40 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.47 | $2.0761 (4.597%, 109.0%/yr) | -5.963% | -141.4% | $46.02 (1.896%) | in range -236040..-234020, 12 ranges, HYPE 62.70 |
| Nest ±20%, own rule | $43.62 | $1.4034 (3.119%, 73.9%/yr) | -3.067% | -72.7% | $45.85 (1.893%) | in range -237970..-233900, 3 ranges, HYPE 62.70 |
| Project X 0.05% ±10%, own rule | $42.70 | $4.4247 (9.833%, 233.1%/yr) | -5.109% | -121.1% | $45.85 (1.882%) | in range -236620..-234600, 11 ranges, HYPE 62.93 |
| Project X 0.05% ±20%, own rule | $44.50 | $2.2872 (5.083%, 120.5%/yr) | -1.118% | -26.5% | $45.85 (1.882%) | in range -237910..-233850, 3 ranges, HYPE 62.93 |
| Project X 0.3% ±10%, own rule | $44.45 | $5.7951 (12.878%, 305.3%/yr) | -1.212% | -28.7% | $45.86 (1.911%) | in range -236520..-234480, 9 ranges, HYPE 62.83 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.48 | $1.9033 (4.230%, 100.3%/yr) | -1.153% | -27.3% | $45.00 (0.000%) | LP fees $1.9454 + funding $0.0688 − hedge fees $0.1109 (140 trades); short 0.2509 vs LP 0.2128 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.45 | $4.7130 (10.473%, 248.3%/yr) | -1.213% | -28.8% | $45.00 (0.000%) | LP fees $4.8941 + funding $0.0801 − hedge fees $0.2612 (212 trades); short 0.2294 vs LP 0.1647 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0041 (-0.009%, -0.2%/yr) | -0.009% | -0.2% | $45.00 (0.000%) | Hypercore reports 7.5% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.1040 (0.231%, 5.5%/yr) | 0.231% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.09 | $0.0862 (0.191%, 4.5%/yr) | 0.191% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 3.77% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.1048 (0.233%, 5.5%/yr) | 0.233% | 5.5% | $45.00 (0.000%) | in felix, 6 moves; Felix 4.99% realised 24h, HyperLend 3.77% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
