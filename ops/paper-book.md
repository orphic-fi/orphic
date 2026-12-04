# Paper book, junior strategies

Marked 2026-12-04T11:54:15Z, 12.79 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $43.69 | $1.9003 (4.208%, 120.0%/yr) | -3.258% | -92.9% | $45.90 (1.620%) | in range -236260..-234240, 8 ranges, HYPE 62.37 |
| Nest ±20%, own rule | $43.29 | $1.1504 (2.556%, 72.9%/yr) | -3.802% | -108.5% | $45.73 (1.616%) | in range -237970..-233900, 3 ranges, HYPE 62.37 |
| Project X 0.05% ±10%, own rule | $43.59 | $3.0634 (6.808%, 194.2%/yr) | -3.132% | -89.3% | $45.78 (1.744%) | in range -235650..-233630, 8 ranges, HYPE 62.76 |
| Project X 0.05% ±20%, own rule | $43.75 | $1.5801 (3.511%, 100.2%/yr) | -2.776% | -79.2% | $45.78 (1.744%) | in range -237910..-233850, 3 ranges, HYPE 62.76 |
| Project X 0.3% ±10%, own rule | $43.32 | $3.8318 (8.515%, 242.9%/yr) | -3.744% | -106.8% | $45.78 (1.725%) | in range -235620..-233520, 8 ranges, HYPE 62.61 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.50 | $1.2825 (2.850%, 81.3%/yr) | -1.114% | -31.8% | $45.00 (0.000%) | LP fees $1.3190 + funding $0.0515 − hedge fees $0.0880 (110 trades); short 0.2170 vs LP 0.2116 HYPE; lowest margin 34% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.27 | $3.0360 (6.747%, 192.5%/yr) | -1.611% | -46.0% | $45.00 (0.000%) | LP fees $3.1774 + funding $0.0602 − hedge fees $0.2016 (165 trades); short 0.3981 vs LP 0.4006 HYPE; lowest margin 27% of short (maintenance 5.0%); 8 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.02 | $0.0169 (0.037%, 1.1%/yr) | 0.037% | 1.1% | $45.00 (0.000%) | Hypercore reports 12.3% APR trailing; 4-day exit |
| Felix USDC, hold | $45.08 | $0.0843 (0.187%, 5.3%/yr) | 0.187% | 5.3% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.07 | $0.0682 (0.152%, 4.3%/yr) | 0.152% | 4.3% | $45.00 (0.000%) | liquidity index; supply APY now 3.83% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.08 | $0.0831 (0.185%, 5.3%/yr) | 0.185% | 5.3% | $45.00 (0.000%) | in felix, 2 moves; Felix 5.58% realised 24h, HyperLend 3.83% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
