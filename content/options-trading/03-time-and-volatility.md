---
order: 3
part: "Part 2: What moves the price"
title: "Time decay and volatility"
summary: "The two forces that quietly decide most options trades: the clock, and how jumpy the market expects a stock to be."
minutes: 14
widget: "options-sim"
goals:
  - "Explain time decay and why it speeds up near expiration"
  - "Define implied volatility in plain terms"
  - "Explain IV crush and why it burns traders around earnings"
  - "Describe why being right on direction isn't enough"
checks:
  - q: "If a stock doesn't move at all, what happens to the value of an option you bought?"
    choices: ["It stays the same", "It slowly goes up", "It slowly goes down from time decay", "It doubles at expiration"]
    answer: 2
    why: "Extrinsic value melts every day. A stock sitting still is a slow loss for an option buyer and a slow win for the seller."
  - q: "Time decay is fastest:"
    choices: ["Right after you buy a 6-month option", "In the last few weeks before expiration", "On weekends only", "It's the same speed the whole time"]
    answer: 1
    why: "Decay is gradual far from expiration and speeds up sharply in the final weeks, especially for at the money options."
  - q: "Implied volatility is best described as:"
    choices: ["How much the stock moved last year", "How much the market expects the stock to move, built into option prices", "The company's debt level", "The number of options traded today"]
    answer: 1
    why: "IV is backed out of current option prices. High IV means options are expensive because traders expect big moves."
  - q: "You buy a call right before earnings. The stock goes up a little after the report, but your call loses value. The most likely reason is:"
    choices: ["The broker made a mistake", "IV crush", "The strike changed", "Dividends"]
    answer: 1
    why: "Before earnings, IV is inflated. Once the news is out, IV collapses, and the drop in extrinsic value can be bigger than the gain from the small move."
---

You can pick the right direction and still lose money on an option. Usually, one of the two forces in this lesson is the reason.

## The clock: time decay

Remember that part of every option's price is **extrinsic value**, what people pay for the chance it becomes valuable before it expires. Every day that passes, there's a little less chance left, so a little less extrinsic value. That daily loss is **time decay**, and traders call it **theta**.

Two things about time decay that matter:

**1. It never stops.** Weekends, holidays, days when the stock doesn't move. If you buy an option and the stock goes nowhere, you lose money a little at a time.

**2. It speeds up near the end.** A 6-month option loses value slowly at first. In the final few weeks, especially the last couple, the decay gets steep. It's like an ice cube that melts slowly in the freezer and then fast once it's on the counter.

That's why the cheap weekly options people gamble on are so dangerous. They're almost pure extrinsic value in the steepest part of the decay curve. They need a big move, right away.

## The mood: implied volatility

**Volatility** is how much a stock's price swings around. A sleepy utility stock might move 1% in a month. A small tech stock might move 20% in a week.

**Implied volatility (IV)** is how much the market **expects** a stock to move from here on, and it's built into option prices. You don't look up IV in a news article. It's worked backward from what people are currently paying for the options.

- **High IV:** traders expect big moves. Options are **expensive**.
- **Low IV:** traders expect calm. Options are **cheap**.

Higher IV means a bigger chance the option ends up valuable, so sellers charge more for it. IV is quoted as a yearly percentage. An IV of 40% roughly means the market expects the stock to stay within about 40% of today's price over a year, most of the time.

## IV crush: the earnings trap

IV usually climbs before a known event: **earnings reports**, FDA decisions, big product launches. Nobody knows what the news will be, so options get pricey.

The moment the news is out, the uncertainty is gone and IV **collapses**. That's **IV crush**. All the extra extrinsic value people paid for the uncertainty disappears overnight.

Here's how that burns people. You buy a call the day before earnings because you're sure the company will beat. It does. The stock goes up 3%. You open your app and your call is **down 40%**. You were right, and the crush ate more value than the move added. To win buying options through earnings, the stock usually has to move **more than the market already expected**, not just in the right direction.

## The three ways to lose when you're right

If you buy an option, you have to be right about three things at once:

1. **Direction:** up or down.
2. **Size:** far enough to beat breakeven.
3. **Timing:** before time decay eats your premium and before expiration.

Plus you have to not overpay for volatility. Getting all of that right is why buying options is hard, and it's a big part of why most retail options buyers lose.

## Try it

In the simulator below:

1. Hit **Buy a call**. Leave the stock price alone and drag **Days that have passed** from 0 to 30. That shrinking number is time decay, with nothing else changing.
2. Notice it drops slowly at first and fast near the end.
3. Hit **Earnings IV crush**. This is a 7-day at the money call bought at 90% IV, the day after earnings when IV fell to 35%. Move the stock up to **$103**, a 3% gain. You're still losing money. Now try $108.
4. Drag **Implied volatility later** back up to 90% and watch the loss disappear. That's how much of the price was just the market's nerves.
