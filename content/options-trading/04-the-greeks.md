---
order: 4
part: "Part 2: What moves the price"
title: "The Greeks"
summary: "Delta, gamma, theta, and vega: four numbers your broker shows you that predict how an option's price will move."
minutes: 12
widget: "options-sim"
goals:
  - "Explain what delta tells you, including the probability shortcut"
  - "Describe gamma, theta, and vega in one sentence each"
  - "Use the Greeks to estimate how an option's price will change"
checks:
  - q: "A call has a delta of 0.40. If the stock goes up $1, the option price goes up about:"
    choices: ["$0.04", "$0.40", "$1.00", "$40"]
    answer: 1
    why: "Delta is how much the option moves per $1 in the stock. 0.40 per share is $40 per contract, since a contract is 100 shares."
  - q: "Put options have a delta that is:"
    choices: ["Positive", "Negative", "Always exactly zero", "Always above 1"]
    answer: 1
    why: "Puts gain value when the stock falls, so their delta is negative, between 0 and -1."
  - q: "An option shows theta of -0.08. What does that mean?"
    choices: ["It loses about $0.08 per share per day from time decay", "It gains $8 a day", "It has 8 days left", "The stock will drop 8%"]
    answer: 0
    why: "Theta is daily time decay. -0.08 per share is about $8 per contract per day, all else equal."
  - q: "Which Greek tells you how sensitive an option is to changes in implied volatility?"
    choices: ["Delta", "Gamma", "Theta", "Vega"]
    answer: 3
    why: "Vega is the volatility Greek. High vega options get hit hardest by IV crush."
---

Your broker shows a bunch of Greek letters next to every option. They look scary, but each one just answers a simple question: **"If this one thing changes, how much will my option's price change?"**

## Delta: the direction one

**Question it answers:** if the stock moves $1, how much does my option move?

- Calls have a delta between **0 and 1**.
- Puts have a delta between **0 and -1**, negative because they gain when the stock falls.

A call with a **delta of 0.50** gains about **$0.50 per share** (that's $50 per contract) for each $1 the stock goes up.

Where delta sits:

- **Deep in the money:** close to 1 (or -1 for puts). The option moves almost like the stock itself.
- **At the money:** about 0.50.
- **Far out of the money:** close to 0. The stock can move and the option barely reacts.

**The shortcut:** traders use delta as a rough estimate of the chance the option ends up **in the money** at expiration. A 0.20 delta call has very roughly a 20% chance. It's not exact, but it's a quick reality check on those cheap lottery-ticket options.

## Gamma: how fast delta changes

**Question it answers:** if the stock moves $1, how much does my **delta** change?

As a call goes deeper into the money, its delta climbs toward 1. Gamma is the speed of that change. It's highest for **at the money options close to expiration**. That's why short-dated options can swing wildly, going from nearly worthless to worth a lot (or back) in a single day.

## Theta: the clock

**Question it answers:** how much value does my option lose per day from time decay?

Theta is shown as a negative number for option buyers. A theta of **-0.05** means the option loses about **$0.05 per share per day**, or $5 per contract, if nothing else changes. As lesson 3 covered, theta gets bigger near expiration.

For **sellers**, theta works in their favor. Every day of decay is money in their pocket.

## Vega: the volatility one

**Question it answers:** if implied volatility moves 1 percentage point, how much does my option's price change?

A vega of **0.10** means the option gains about $0.10 per share if IV goes up 1 point, and loses $0.10 if IV drops 1 point. Longer-dated options have more vega. Vega is the Greek behind IV crush.

## Putting them together

Say you own one call with these Greeks: **delta 0.45, theta -0.06, vega 0.12**. Tomorrow the stock rises $2, one day passes, and IV drops 3 points.

- Delta: +$2 x 0.45 = **+$0.90**
- Theta: one day = **-$0.06**
- Vega: -3 points x 0.12 = **-$0.36**

Net: about **+$0.48 per share**, or roughly +$48 on the contract. It's an estimate (gamma shifts delta along the way), but this is how traders think about what's pushing their position around.

> **Memory hook:** **D**elta is **D**irection. **T**heta is **T**ime. **V**ega is **V**olatility. **G**amma is how fast delta **G**rows.

## Try it

In the simulator, hit **Buy a call**, then:

1. Move the stock price $1 at a time with 0 days passed. The change in profit per contract, divided by 100, is roughly the delta.
2. Change the strike far above the stock price (a far out of the money call) and do the same thing. The option barely moves, so delta is low.
3. Move the strike right to the stock price and set days to expiration to 3. Small moves in the stock now cause big swings. That's gamma.
