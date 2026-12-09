---
order: 2
part: "Part 1: How options work"
title: "Profit, loss, and breakeven"
summary: "Where a trade starts making money, what in the money means, and the difference between intrinsic and extrinsic value."
minutes: 14
widget: "options-sim"
goals:
  - "Calculate breakeven for a call and a put"
  - "Tell whether an option is in, at, or out of the money"
  - "Split an option's price into intrinsic and extrinsic value"
  - "Read a profit and loss chart"
checks:
  - q: "You buy a $50 call for $3.00. What's your breakeven at expiration?"
    choices: ["$47", "$50", "$53", "$56"]
    answer: 2
    why: "For a call, breakeven is the strike plus the premium: $50 + $3 = $53. The stock has to get past that for you to profit at expiration."
  - q: "You buy a $50 put for $2.00. What's your breakeven at expiration?"
    choices: ["$48", "$50", "$52", "$46"]
    answer: 0
    why: "For a put, breakeven is the strike minus the premium: $50 - $2 = $48."
  - q: "A stock is at $60. A $55 call is:"
    choices: ["Out of the money", "At the money", "In the money", "Expired"]
    answer: 2
    why: "The call lets you buy at $55 a stock worth $60, so it already has $5 of real value. That's in the money."
  - q: "A stock is at $60 and a $55 call costs $7. How much of that is extrinsic (time) value?"
    choices: ["$0", "$2", "$5", "$7"]
    answer: 1
    why: "Intrinsic value is $60 - $55 = $5. The rest, $7 - $5 = $2, is extrinsic value, which melts away by expiration."
  - q: "An out of the money option is made of:"
    choices: ["Only intrinsic value", "Only extrinsic value", "Half intrinsic, half extrinsic", "Nothing, it's free"]
    answer: 1
    why: "If an option has no real value yet, everything you pay for it is extrinsic: time and volatility. That's why most out of the money options expire worthless."
---

Lesson 1 showed that a call makes money when the stock goes up. The catch is it has to go up **enough**, and **fast enough**. This lesson is about where that line is.

## Breakeven

At expiration, you only profit if the option is worth more than you paid for it.

- **Call breakeven = strike + premium**
- **Put breakeven = strike - premium**

Back to the example: a **$105 call** bought for **$2.00**. Breakeven is **$107**. If the stock finishes at $106 on expiration day, it went up 6%, the call is worth $1, and you still **lost $100**. The stock went the right way and you lost money anyway. That surprises a lot of people.

## In, at, or out of the money

This describes where the stock is compared to the strike right now.

**For calls:**

- **In the money (ITM):** stock is **above** the strike. A $95 call with the stock at $100 is ITM.
- **At the money (ATM):** stock is right at the strike.
- **Out of the money (OTM):** stock is **below** the strike. A $105 call with the stock at $100 is OTM.

**For puts it flips:** a put is ITM when the stock is **below** the strike, and OTM when the stock is above it.

> **Memory hook:** In the money means the option would be worth something if it expired right now. Out of the money means it wouldn't.

## What you're actually paying for

Every option's price has two parts.

**Intrinsic value** is what the option would be worth if it expired this second. It's how far in the money it is.

- A $95 call with the stock at $100 has **$5** of intrinsic value.
- An OTM option has **zero** intrinsic value.

**Extrinsic value** (also called time value) is everything else. It's what people pay for the **chance** the option becomes more valuable before it expires. It depends on two things: **how much time is left** and **how much the stock tends to move** (volatility, lesson 3).

**Premium = intrinsic value + extrinsic value**

Example: the stock is at $100 and a $95 call costs $7. Intrinsic is $5. Extrinsic is $2.

Here's the key thing: **extrinsic value always goes to zero by expiration.** On expiration day, an option is worth exactly its intrinsic value and nothing more. So when you buy an OTM option, 100% of what you pay is extrinsic, a melting ice cube. The stock has to move far enough, fast enough, to beat the melt.

## Reading a profit and loss chart

Traders draw trades as a line: **stock price** along the bottom, **profit or loss** up the side.

For a bought call, the line at expiration looks like a hockey stick:

- **Flat** at your max loss (the premium) for every price below the strike. The option is worthless there, and it doesn't matter how far below.
- **Bends up** at the strike and climbs one-for-one with the stock above it.
- **Crosses zero** at the breakeven.

A bought put is the mirror image: flat on the right, climbing as the stock falls on the left.

Before expiration, the line is a smooth curve sitting **above** the hockey stick, because the option still has some time value left. As days pass, that curve sinks down toward the hockey stick. You'll see this happen in the simulator below.

## Try it

Open the simulator, hit **Buy a call**, and then:

1. Drag **Stock price later** around. Notice the dot on the chart and the dollar result.
2. Set the stock to exactly the breakeven price, then drag **Days that have passed** to expiration. Watch your profit go to about zero.
3. Set the stock to **$106** at expiration. The stock went up 6% and you still lost money. That's breakeven at work.
4. Switch to **Put** and run the same experiments with the stock going down.
