# Paper book, junior strategies

Marked 2026-12-05T23:09:06Z, 14.26 days since 2026-11-21T16:51:00Z. $45 paper per line. All figures are estimates from onchain state; nothing is sent, nothing is promised. Annualised = simple, return × 365 / days, and means little this early.

| Strategy | Equity | Fees or yield | Total return | Annualised | Hold same tokens | Note |
|---|---|---|---|---|---|---|
| Nest ±10%, Circuit Ranger (live paper) | $42.19 | $2.0550 (4.550%, 116.4%/yr) | -6.585% | -168.5% | $44.59 (-1.280%) | in range -237250..-235240, 10 ranges, HYPE 58.86 |
| Nest ±20%, own rule | $42.50 | $1.3589 (3.020%, 77.3%/yr) | -5.562% | -142.3% | $44.42 (-1.288%) | in range -237970..-233900, 3 ranges, HYPE 58.86 |
| Project X 0.05% ±10%, own rule | $41.44 | $4.0999 (9.111%, 233.2%/yr) | -7.913% | -202.5% | $44.39 (-1.365%) | in range -236620..-234600, 11 ranges, HYPE 58.99 |
| Project X 0.05% ±20%, own rule | $43.18 | $2.0974 (4.661%, 119.3%/yr) | -4.034% | -103.2% | $44.39 (-1.365%) | in range -237910..-233850, 3 ranges, HYPE 58.99 |
| Project X 0.3% ±10%, own rule | $42.92 | $5.3795 (11.955%, 305.9%/yr) | -4.626% | -118.4% | $44.38 (-1.378%) | in range -236520..-234480, 9 ranges, HYPE 58.85 |
| Project X 0.05% ±20% + $HYPE short on Hypercore, own rule | $44.53 | $1.7382 (3.863%, 98.8%/yr) | -1.042% | -26.7% | $45.00 (0.000%) | LP fees $1.7773 + funding $0.0638 − hedge fees $0.1029 (127 trades); short 0.3114 vs LP 0.3073 HYPE; lowest margin 27% of short (maintenance 5.0%); 3 ranges; hold = $45 USDC |
| Project X 0.3% ±10% + $HYPE short on Hypercore, own rule | $44.55 | $4.3622 (9.694%, 248.1%/yr) | -0.998% | -25.5% | $45.00 (0.000%) | LP fees $4.5283 + funding $0.0753 − hedge fees $0.2414 (193 trades); short 0.3491 vs LP 0.3553 HYPE; lowest margin 25% of short (maintenance 5.0%); 9 ranges; hold = $45 USDC |
| HLP (Hypercore vault) | $44.99 | $-0.0071 (-0.016%, -0.4%/yr) | -0.016% | -0.4% | $45.00 (0.000%) | Hypercore reports 9.2% APR trailing; 4-day exit |
| Felix USDC, hold | $45.10 | $0.0970 (0.216%, 5.5%/yr) | 0.216% | 5.5% | $45.00 (0.000%) | price per share, Morpho vault |
| HyperLend USDC, hold | $45.08 | $0.0792 (0.176%, 4.5%/yr) | 0.176% | 4.5% | $45.00 (0.000%) | liquidity index; supply APY now 8.06% |
| Lending rotation, Felix or HyperLend (0.5 pt rule, no gas) | $45.10 | $0.0970 (0.215%, 5.5%/yr) | 0.215% | 5.5% | $45.00 (0.000%) | in hyperlend, 3 moves; Felix 7.78% realised 24h, HyperLend 8.06% posted |

Range lines: fees credited per swap from pool Swap events at our share of pool liquidity while in range; recentres are paper swaps at the pool price with no fee, slippage or gas charged. Own rule: recentre when the price is within 2% of an edge, at most every 6h. The live line follows Circuit's own range opens from ops/ranger-paper.log. "Hold" is the same starting tokens held, so total return minus hold is what the strategy added or cost. HLP: chain-linked vault pnl over account value from Hypercore. Lending: Felix price per share, HyperLend liquidity index. Rotation moves when the other venue's rate is 0.5 pt higher at a 6h step, with no gas charged. Hedged lines: same range and rule as the matching unhedged line (Project X 0.05% ±20% and 0.3% ±10%), with 5/6 of the stake in the LP and 1/6 as Hypercore margin for a HYPE short sized to the position's HYPE, resized hourly when more than 5% off and at each recentre at the 0.045% taker fee, earning or paying Hypercore's hourly funding; their fees column is LP fees plus funding minus hedge fees, and their hold is $45 USDC because it is meant to carry no HYPE price exposure. Not charged: basis between Hypercore and the pool, LP gas, and the paper swap and transfer at each recentre.

Source: keeper/scripts/paperBook.mjs. Log: ops/paper-book.log.
