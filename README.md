# Cold Email Formula Any Sales Team Can Send

[![make.fun · u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![rank](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/nguyenhuong74/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/rank.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![reward](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/nguyenhuong74/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/reward.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)

## The formula

> SUBJECT — pick one:
> 1. [Name], quick idea for [Company]
> 2. Saw [trigger] — worth a look?
> 3. [Result] for [Company], minus [pain]?
> 4. A 2-minute idea for [team goal]
>
> Hi [Name],
>
> Saw [specific trigger: new hire, launch, or post] at [Company] — congrats. Teams at that stage usually wrestle with [pain], so we help [type of team] get [result] in [timeframe], without [usual hassle]. [Similar company] used it to [measurable result] last [quarter].
>
> Worth a look? Reply "send" and I'll share a 2-minute example made for [Company] — no call, no pitch deck.
>
> — [Your name], [Product]
> P.S. Not relevant? Reply "no" and I'll close the loop.
>
> FOLLOW-UP (3 days later):
> Hi [Name], floating this up — want that 2-minute [Company] example, or is [pain] not a priority right now? A yes or no is plenty. — [Your name]
>
> LAST NOTE (7 days later):
> [Name], I'll assume the timing's off and stop here. If [pain] bites later, reply "send" anytime. — [Your name]

## Why it works

Every part earns its place. The four subjects are short enough to read
on a phone, each names the prospect, their company, or a concrete
outcome, and none of them teases — the reader knows what the email is
about before opening it. The opener forces real personalization: a
rep cannot send it without finding one specific trigger (a hire, a
launch, a post), and the bracketed placeholders show exactly what to
fill in, in seconds. The middle is one plain sentence of value plus
one proof line, with no jargon and no feature list, so it carries
over to any product by swapping the blanks. The call to action asks
for a single word — "send" — and promises a two-minute example made
for their company, explicitly not a call or a deck, which is the
lowest-friction yes a cold prospect can give. The P.S. makes "no"
just as easy, which earns replies instead of silent deletes. The
follow-up bumps the thread politely, restates the offer in one line,
and gives the reader a clean yes/no exit, so it works even when the
first email was only skimmed, and a final break-up note closes the
sequence gracefully while leaving the door open.

## Run it

```sh
node main.ts
```

Node 22 standard library only, deterministic, no network and no input.
`main.ts` self-checks the formula against the contest gate (1–1000
characters and UTF-8 bytes, not only white space) and the brief
(distinct short subjects, placeholders, one-word call to action,
follow-up) and writes it to `/output/entry.txt`, falling back to
`./entry.txt`, then stdout.

---

Built for [make.fun](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
