---
layout: post
title: "How to test a market hypothesis: one protocol, 32 ideas"
date: 2026-12-25
updated: 2026-12-26
description: "A testing protocol for market hypotheses, refined across 32 ideas in prediction markets, crypto and stocks: pre-written rules, held-out dates, real costs, and checks on the test itself."
---

Markets are a good place to practice evaluation. The data is noisy, there's a strong baseline in the price itself, and there are many ways to produce a convincing result that isn't real.

This post describes the protocol I used to test 32 hypotheses across prediction markets, crypto and stocks, and what each step is there to catch. Everything was done with historical data or on paper.

*I worked on this with an AI assistant, which did much of the coding, data collection and research.*

## The baseline: the market price

Most of the hypotheses used [Kalshi](https://kalshi.com), where a contract pays $1 if something happens and $0 if it doesn't. A contract at 40¢ is roughly the market saying "40% chance."

That makes the price a forecast, and it's the right thing to compare against. A model that's right 75% of the time sounds good until you see that the market is too. So models were scored against the price using log loss, not against a coin flip.

It's a demanding baseline. On 15-minute Bitcoin contracts I compared it with spot-price models, Amazon's Chronos-2 forecasting model and a neural network that reads price charts. The market price was the most accurate forecast of the group.

## The protocol

The steps were refined along the way. By the end, most tests followed this order:

1. **State the mechanism.** Who is mispricing this, and why hasn't it been corrected?
2. **Check the data without looking at profit.** Coverage, time stamps, missing values and contract rules.
3. **Write the rules first.** Entry, exit, costs and pass mark go in a plan file before any scoring.
4. **Split the dates.** Choose on one period, then score once on another.
5. **Charge real costs.** Fees, spreads and slippage.
6. **Group related bets.** Forty cities under one storm are one event, not forty.
7. **Test the test.** Run it on made-up markets and planted biases, plus a "cheating" version that should win easily.
8. **Score once and keep the verdict.** No switching to the best-looking slice afterwards.

The rest of this post covers the steps that mattered most.

## Hold out data, and score it once

This step changed the most conclusions. The chart shows six hypotheses, each with its original result next to its result on dates that weren't used to find it.

{% include chart-edges.html %}

For example, buying near-certain gas and diesel contracts late in the evening averaged +5.2¢ on the 52 evenings where the pattern appeared. With the rule frozen, 180 other evenings gave −1.0¢ over 768 buys.

Held-out data matters even more when you search over many options. I compared 54 ways of combining stock signals from company insiders, fund managers, Congress and two well-known investors. The best led the average stock by 1.4% a year in the selection period, and only about 5% of random shuffles did as well. On the held-out years it trailed by 0.4%. With 54 candidates, one of them will look good by chance.

## Use prices someone could actually trade at

A scan of hourly average prices suggested buyers were overpaying for two families of crypto contracts. An hourly average isn't a price anyone can trade at, though, so the next step was to replay individual trades. The gap didn't carry over: the two came out at −4.2¢ and −3.8¢ a contract.

After that, scans were used only to generate hypotheses, never to confirm them.

A cheap version of the same check is to assume every fill is 1¢ worse. In one cross-exchange comparison, that moved the result from +1.57% to −0.38%, which shows how much depended on perfect fills.

## Look past the summary number

Three statistics that needed a second look:

- **Win rate.** One S&P 500 rule won on 20 of 25 days and still averaged −10.8¢ a contract, because the losing days were much larger. Win rate says nothing about size.
- **Accuracy.** In one market the answer was public before trading closed, and the rule was right 253 times out of 253. The contracts already cost 99 to 100¢, so the price had the information too.
- **The mean.** Over a year, Aswath Damodaran's publicly announced stock purchases returned 42% on average, against 15% for the S&P 500. Three of the 23 made the difference, and the typical pick was close to the index. The median tells you something the mean hides.

## Watch for leaks

Some bugs create results that look like skill. A few that the checks were built to catch:

| Problem | Safeguard |
|---|---|
| Some contracts stop trading the moment they resolve, so counting back from the close reveals the answer | Count back from the scheduled close |
| Offers tend to fill just before they lose | Count a fill only when a trade goes past the offer price |
| Failed companies disappear from price data | Use historical index lists, and count what's missing |
| Stock splits look like buying | Adjust share counts |

Time stamps deserve special care. In one comparison, two exchanges' price changes barely matched, with a score of 0.024. After shifting one feed by a minute, they matched at 0.989. What looked like one exchange leading the other was mostly a labelling difference.

## Reading the results

Each hypothesis ended with one of a few verdicts: closed, unproven, or not testable with the data available. Most were closed, which is what a strict protocol should do with a wide set of ideas.

Two weather hypotheses are marked unproven: one on rain, one on overnight low temperatures. Both were positive on paper, over 298 and 18 observations, but neither met the statistical threshold set in advance. The right next step for those is more data, not more adjusting.

## What carries over

None of this is specific to markets. The same habits apply to evaluating a model:

- Pick the strongest baseline you can find, and compare against that.
- Write down what would change your mind before you look.
- Keep a test set you only use once.
- Check that the metric measures something you could actually use.
- Be most careful with your best result.

I used the same approach when [testing low-precision training](/blog/2026/fp8-lora-gh200/), where checking the model before any training explained most of the effect.

*This is a summary of methods, not financial advice. All results are from historical data or paper trades.*
