# Grandma's Funniest One-Liner

[![make.fun competition](https://make.fun/badge/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/WuYuanJie-211/grandma-s-funniest-one-liner-20261218/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-5888f37e/WuYuanJie-211/grandma-s-funniest-one-liner-20261218/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandma-s-funniest-one-liner-20261218)

Entry for the make.fun bounty "Grandma's Funniest One-Liner".

`main.ts` writes the one-liner to `/output/entry.txt`. The line is a
grandma-typed text: a warm greeting, short sentences, and a sign-off,
built around a 50c soup coupon that expires in 2027.

Design notes:

- The voice is the joke's engine: "Hi sweetie" up front, full-stop
  sentences instead of texting shorthand, and a letter-style
  "Love, Grandma" sign-off on a text message.
- The turn is a gentle non-sequitur: she will call soon because the
  coupon expires in 2027 — a deadline years away treated as a reason
  to act now — then she softens it with "but I don't want to rush
  you", apologising for an urgency that does not exist.
- The stakes stay tiny and specific (50c, soup), which keeps the
  line warm rather than sarcastic: the humour is thrift and
  tenderness, not a punchline at grandma's expense.
- The entry is 111 characters of plain ASCII on a single line,
  inside the 1..120 gate with margin; `main.ts` validates the
  length, single-line shape, and trimming before writing, then
  reads the file back and checks its mode is 0644.

Run the entry program with:

```sh
ENTRY_OUT=/output/entry.txt bun main.ts
```
