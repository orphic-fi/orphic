# Paper book, junior strategies

Marked 2026-11-30T06:11:30Z, 8.56 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $46.10 | $0.9858 (2.183%, 93.1%/yr) | 2.077% | 88.6% | $47.57 (5.332%) | in range -235650..-233640, 4 ranges, HYPE 66.86 |
| Nest ±20%, own rule | $47.35 | $0.5283 (1.174%, 50.1%/yr) | 5.233% | 223.2% | $47.40 (5.334%) | in range -237550..-233480, 1 range, HYPE 66.86 |
| Project X 0.05% ±10%, own rule | $46.75 | $1.6496 (3.666%, 156.4%/yr) | 3.879% | 165.5% | $47.26 (5.030%) | in range -235680..-233660, 4 ranges, HYPE 66.75 |
| Project X 0.05% ±20%, own rule | $47.58 | $0.8301 (1.845%, 78.7%/yr) | 5.736% | 244.7% | $47.26 (5.030%) | in range -237510..-233440, 1 range, HYPE 66.75 |
| Project X 0.3% ±10%, own rule | $47.06 | $1.9179 (4.262%, 181.8%/yr) | 4.584% | 195.5% | $47.37 (5.258%) | in range -235620..-233580, 4 ranges, HYPE 66.88 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.82 | $0.6758 (1.502%, 64.1%/yr) | -0.390% | -16.7% | $45.00 (0.000%) | LP fees $0.6917 + funding $0.0328 − hedge fees $0.0486 (66 trades); short 0.1761 vs LP 0.1779 HYPE; lowest margin 34% of short (maintenance 5.0%); 1 range; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.87 | $1.5096 (3.355%, 143.1%/yr) | -0.279% | -11.9% | $45.00 (0.000%) | LP fees $1.5858 + funding $0.0381 − hedge fees $0.1142 (104 trades); short 0.2132 vs LP 0.2180 HYPE; lowest margin 28% of short (maintenance 5.0%); 4 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $45.00 | $-0.0023 (-0.005%, -0.2%/yr) | -0.005% | -0.2% | $45.00 (0.000%) | Hypercore reports 12.6% APR trailing; 4-day exit |
| Felix USDC, hold | $45.04 | $0.0429 (0.095%, 4.1%/yr) | 0.095% | 4.1% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.04 | $0.0439 (0.098%, 4.2%/yr) | 0.098% | 4.2% | $45.00 (0.000%) | liquidity index; supply APY now 3.93% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.04 | $0.0437 (0.097%, 4.1%/yr) | 0.097% | 4.1% | $45.00 (0.000%) | in hyperlend, 1 move; Felix 3.98% realised 24h, HyperLend 3.93% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
