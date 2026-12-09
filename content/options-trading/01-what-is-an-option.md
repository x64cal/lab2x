---
order: 1
part: "Part 1: How options work"
title: "What an option actually is"
summary: "Calls, puts, strike prices, expiration, and premium. The five words you need before anything else makes sense."
minutes: 12
goals:
  - "Explain what a call and a put are"
  - "Define strike price, expiration, and premium"
  - "Calculate what one contract costs"
  - "Explain the difference between buying and selling an option"
checks:
  - q: "You think a stock is about to go up. Which option would you buy?"
    choices: ["A put", "A call", "Either one, they do the same thing", "Neither, options only work when stocks go down"]
    answer: 1
    why: "A call gains value when the stock goes up. A put gains value when it goes down."
  - q: "An option is quoted at $1.50. What does one contract cost?"
    choices: ["$1.50", "$15", "$150", "$1,500"]
    answer: 2
    why: "One contract covers 100 shares, so $1.50 x 100 = $150."
  - q: "The strike price is:"
    choices: ["What you pay for the option", "The price the option lets you buy or sell the stock at", "The stock's price today", "The date the option expires"]
    answer: 1
    why: "The strike is the locked-in price. The premium is what you pay for the contract."
  - q: "If you buy an option, the most you can lose is:"
    choices: ["The premium you paid", "Unlimited", "The strike price times 100", "Nothing, buying is risk free"]
    answer: 0
    why: "A buyer's worst case is the option expiring worthless, so you lose what you paid. Sellers are the ones who can lose more."
  - q: "What happens to most options that are worthless at expiration?"
    choices: ["They roll over to next month", "They expire and the buyer loses the premium", "The broker refunds the buyer", "They turn into shares"]
    answer: 1
    why: "An option that isn't worth anything at expiration just disappears. The buyer's premium is gone and the seller keeps it."
---

An **option** is a contract that gives you the right, but not the obligation, to buy or sell 100 shares of a stock at a locked-in price before a certain date.

That's it. Everything else is details on top of that one sentence. The easiest way to understand it is with something you already know.

## The concert ticket analogy

Say a concert is announced and tickets will cost $100. A friend offers you a deal: pay him $10 now, and he guarantees you can buy a ticket from him for $100 any time before the show.

- If the artist blows up and tickets start reselling for $300, your $10 deal is suddenly worth a lot. You can buy at $100 and the ticket is worth $300.
- If nobody cares about the show and tickets drop to $60, you just don't use the deal. You're out the $10, and that's all.

That $10 deal is basically a **call option**. You paid a small amount for the right to buy at a fixed price, which could be worth a lot if prices go up, and if they don't, the most you lose is the $10.

## The two types

**Call:** the right to **buy** 100 shares at the strike price. Calls make money when the stock goes **up**.

**Put:** the right to **sell** 100 shares at the strike price. Puts make money when the stock goes **down**. Think of a put like insurance: if your stock crashes, you still get to sell it at the higher price you locked in.

> **Memory hook:** Call it **up**, put it **down**. You "call" someone up, and you "put" something down.

## The words that matter

**Underlying:** the stock the option is on. Apple, Tesla, an ETF like SPY, whatever.

**Strike price:** the locked-in price. A $105 call lets you buy the stock at $105 no matter how high it goes.

**Expiration date:** the deadline. After it passes, the option no longer exists. Options can expire in a day, a week, a month, or more than a year.

**Premium:** what the option costs. Options are quoted **per share**, but one contract always covers **100 shares**. So if an option is quoted at $2.00, one contract costs **$200**. This trips up every beginner at least once.

**Contract:** one option, covering 100 shares.

## Buying versus selling

Every option has a buyer and a seller.

- The **buyer** pays the premium and gets the **right** to buy or sell the stock. The buyer's worst case is losing the premium.
- The **seller** (also called the writer) collects the premium and takes on the **obligation**. If the buyer uses the option, the seller has to deliver. Sellers get paid up front, but they carry the bigger risk.

You can do either one. Most beginners start by buying, because the risk is capped at what you paid. Selling comes up in lesson 5.

## What actually happens with an option

You have three choices with an option you bought:

1. **Sell it** before it expires. This is what most traders actually do. If the option went up in value, you sell it for more than you paid and keep the difference. You never touch the shares.
2. **Exercise it.** You actually buy (call) or sell (put) 100 shares at the strike. This takes a lot of cash. Buying 100 shares at $105 is $10,500.
3. **Let it expire.** If it's worthless, it disappears and your premium is gone. If it's worth something, many brokers automatically exercise it, so don't let a valuable option sit until the last minute without a plan.

## A first example

A stock is at **$100**. You buy one **$105 call** that expires in **30 days** for **$2.00**, which costs **$200**.

- The stock jumps to **$112** before expiration. Your call lets you buy at $105 a stock worth $112, so it's worth at least **$7** per share, or **$700**. You paid $200, so you're up **$500**.
- The stock stays at **$100**. Nobody wants the right to buy at $105 something worth $100. The call expires worthless. You lose **$200**.
- The stock drops to **$80**. Same thing. You lose **$200**, but not a penny more. If you'd bought 100 shares instead, you'd have lost $2,000.

That's the appeal: a small, capped risk with a big possible upside. In the next lesson you'll see exactly where the profit starts and why "the stock went up" isn't always enough to make money.
