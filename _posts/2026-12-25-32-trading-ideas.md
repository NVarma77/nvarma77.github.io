---
layout: post
title: "I tried 32 ways to beat the market. Two are still alive, on paper"
date: 2026-12-25
description: "32 trading ideas across Kalshi, crypto and stocks, and no proven way to make money. What I learned was how convincing a wrong result can look."
---

Between December 17 and 25, I went looking for a trading edge. I covered 15-minute Bitcoin contracts, gas prices, rain, NBA stat lines, Twitter stock pickers, company insiders and members of Congress.

**I didn't find a proven way to make money.** Of 32 ideas, two weather bets are still alive on paper, and three couldn't be tested at all. The rest lost money, failed the bar I'd set, or did no better than an index fund. I never placed a real trade.

What I got instead was a good education in how a wrong result looks when it's dressed up as a right one.

*I worked on this with an AI assistant, which did much of the coding, data collection and research. It made mistakes too, and one of them is below.*

## How prediction markets work, briefly

Most of the ideas used [Kalshi](https://kalshi.com), where a contract pays $1 if something happens and $0 if it doesn't. A contract at 40¢ is roughly the market saying "40% chance."

So being right isn't enough. If you're right 90% of the time but pay 91¢, you lose money. You have to be more accurate than the price.

## The rules

Most of these came from being fooled once and not wanting it to happen again:

1. **Write the test down first.** Entry, exit, costs and pass mark, all before seeing any profit numbers.
2. **Split the dates.** Find the idea in one period, then score it once on another.
3. **Charge real costs.** Fees, spreads and slippage.
4. **Count related bets once.** Forty cities under one storm are one event, not forty.
5. **Keep the verdict.** No rescuing a failed idea by picking its best slice.

## Finding a pattern is easy. Repeating it is hard

While closing out one failed idea, I noticed that buying near-certain gas and diesel contracts late in the evening had won 98% of the time and made 5.2¢ a contract. It looked great.

I froze the rule and ran it on 180 evenings I hadn't looked at. Over 768 buys, it lost 1.0¢ a contract.

That kept happening:

{% include chart-edges.html %}

Stocks were no different. I tested 54 ways to combine signals from company insiders, fund managers, Congress and two well-known investors. The best one beat the average stock by 1.4% a year in the period I picked it from. Only about 5% of random shuffles did as well. Then it trailed by 0.4% a year on the dates I'd held back.

If you try enough ideas, one of them will look brilliant by luck.

## Four ways I got fooled

### A high win rate

Betting against long-shot S&P 500 outcomes won on 20 of 25 days. It still lost 10.8¢ a contract, because two bad days wiped out everything the others had made. Winning often and making money are different things.

### A price nobody could trade at

A big scan showed people steadily overpaying for certain Bitcoin contracts. The assistant called the gaps "much too steady to be luck."

They came from hourly average prices, which nobody can actually buy at. When we replayed real trades, the two ideas lost 4.2¢ and 3.8¢ a contract.

### Being right too late

One contract's answer became public hours before trading stopped. Our side was right **253 times out of 253**. It also already cost 99 to 100¢, so there was nothing left to earn.

### A flattering average

Over a year, Aswath Damodaran's publicly announced stock purchases returned 42% on average, against 15% for the S&P 500. But three purchases, one of Tesla and two of Facebook/Meta, made the difference. The typical pick slightly trailed the index.

## The market already knew

The clearest lesson came from Bitcoin. We tried spot-price models, Amazon's Chronos-2 forecasting model and a neural network that read price charts. **None of them forecast better than Kalshi's own price.**

We even found a public feed that matched Kalshi's official settlement price to the cent, on all 5,312 quarter-hours checked. It still didn't help. The feed was a trailing average, so by the time it moved, the market had already moved.

When a model disagreed with the price, the price was usually right.

## What survived

Two weather ideas are still standing: one on rain, one on overnight low temperatures. The rain one made 3.7¢ a contract over 298 paper buys. The temperature one made 12.1¢, but on only 18.

Neither is proven. Both fell short of the statistical bar I'd set, and luck could explain either one.

They do have something in common. They don't depend on being faster or better at predicting the weather. They depend on people misreading what the contract actually pays out on. If there's an edge here for someone like me, I think it's in reading the rules carefully.

## What I'd tell someone starting out

- **Compare yourself to the price, not to a coin flip.** Being right 75% of the time means nothing if the market is too.
- **Hold back data, and look at it once.** After you've looked, it can't give you a fair test again.
- **Assume 1¢ worse on every trade.** That alone turned one of my best-looking results from +1.57% to −0.38%.
- **Be suspicious of your best result.** It's the one most likely to be luck.
- **Have an index fund as the baseline.** It beat almost everything I tried in stocks.

This is the same lesson I ran into [testing low-precision training](/blog/2026/fp8-lora-gh200/): the first explanation that fits is rarely the one that survives a proper test.

*This is a write-up of an experiment, not financial advice. All results are backtests or paper trades.*
