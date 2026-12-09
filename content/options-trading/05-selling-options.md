---
order: 5
part: "Part 3: Strategy and risk"
title: "Selling options: being the casino"
summary: "Covered calls, cash-secured puts, assignment, and why selling naked is how accounts blow up."
minutes: 14
widget: "options-sim"
goals:
  - "Explain why option sellers win more often than buyers"
  - "Describe a covered call and a cash-secured put"
  - "Explain assignment"
  - "Explain why selling naked calls has unlimited risk"
checks:
  - q: "When you sell an option, you:"
    choices: ["Pay the premium", "Collect the premium up front and take on an obligation", "Get the right to buy shares", "Can't lose money"]
    answer: 1
    why: "The seller gets paid now, and in exchange has to buy or sell shares if the option is exercised."
  - q: "A covered call means:"
    choices: ["You sell a call while owning 100 shares of the stock", "You buy a call and a put", "You sell a call without owning the stock", "Your broker insures the trade"]
    answer: 0
    why: "Owning the shares covers you. If the call gets exercised, you deliver shares you already have."
  - q: "You sell a $45 cash-secured put on a stock at $50 and collect $1.00. At expiration the stock is at $40. What happens?"
    choices: ["The put expires worthless", "You're assigned and buy 100 shares at $45", "You're assigned and sell 100 shares at $45", "You get your $100 back"]
    answer: 1
    why: "The put is in the money, so you're obligated to buy 100 shares at $45, even though they're worth $40. The $1 premium softens it to an effective cost of $44."
  - q: "Why is selling a naked call so dangerous?"
    choices: ["The premium is tiny", "There's no limit to how high a stock can go, so the loss has no ceiling", "It's illegal", "Brokers charge huge fees"]
    answer: 1
    why: "If you have to deliver shares you don't own, you buy them at whatever the price is. A stock can rise without limit, so your possible loss is unlimited."
---

Every option has a buyer and a seller. If most buyers lose, someone is on the other side collecting. That's the seller.

Selling options is like being an insurance company or a casino. You collect a payment up front, most of the time nothing happens and you keep it, and once in a while you pay out big.

## Why sellers win more often

Remember lessons 2 and 3:

- Most out of the money options **expire worthless**. When they do, the seller keeps the whole premium.
- **Time decay** works for the seller. Every day that passes, the option they sold gets cheaper, and they can buy it back for less or just let it expire.
- Implied volatility tends to be a little **higher** than how much stocks actually end up moving. Over time, sellers get paid a bit extra for the uncertainty.

The catch: sellers make a **small, capped profit** most of the time and take a **large loss** some of the time. One bad trade can wipe out months of small wins. The whole game for sellers is managing that risk.

## Assignment

When a buyer exercises an option, the seller is **assigned**. That means:

- If you sold a **call** and get assigned, you have to **sell** 100 shares at the strike.
- If you sold a **put** and get assigned, you have to **buy** 100 shares at the strike.

Assignment usually happens to options that are in the money at expiration, but it can happen early. As a seller, you always need to be ready to actually deliver.

## The covered call

You **own 100 shares** of a stock and **sell a call** against them.

Example: you own 100 shares at $50. You sell a $55 call that expires in a month for $1.00, and collect **$100**.

- **Stock stays under $55:** the call expires worthless. You keep the $100 and your shares. You can do it again next month.
- **Stock goes above $55:** you're assigned and sell your shares at $55. You made $5 a share on the stock plus the $1 premium. The downside is you **miss out** on anything above $55.
- **Stock crashes to $40:** the call expires worthless and you keep the $100, but you still lost $1,000 on the shares. The premium only cushions it a little.

Covered calls are one of the more conservative strategies. You're trading away big upside for steady income on shares you already own.

## The cash-secured put

You **sell a put** and keep enough cash in your account to buy the 100 shares if you're assigned.

Example: a stock is at $50 and you'd be happy to own it at $45. You sell a $45 put for $1.00 and collect **$100**. You keep $4,500 in cash set aside.

- **Stock stays above $45:** the put expires worthless and you keep the $100.
- **Stock drops below $45:** you're assigned and buy 100 shares at $45. Your real cost is **$44** a share because of the premium. That's fine if you wanted the stock anyway, and painful if it keeps falling.

People sometimes chain these together: sell puts until assigned, then sell covered calls on the shares until they're called away, then start over. That's called **the wheel**.

## Naked selling: where accounts blow up

Selling an option **without** the shares or cash to back it is **naked** selling.

A **naked call** has **unlimited risk**. If you sold a $55 call without owning the stock and it jumps to $150 on a buyout, you have to buy 100 shares at $150 and sell them at $55. That's a $9,500 loss on a trade that paid you $100. Brokers usually won't even let beginners do this, and for good reason.

> **Rule:** If you're new, only sell options that are covered by shares you own or cash you've set aside.

## Try it

In the simulator, hit **Sell a put**:

1. Notice the max gain is just the premium you collected, and the max loss is much bigger.
2. Leave the stock alone and drag the days to expiration. Time decay is now making you money.
3. Drag the stock down to $80. See how fast a small, steady trade turns into a big loss.
4. Switch it to **Sell** a **Call**. The max loss now says **Unlimited**. That's a naked call.
