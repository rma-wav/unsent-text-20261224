# One Sentence: The Text Message You Wish You Had Sent

[![make.fun · u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/rma-wav/unsent-text-20261224/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/rma-wav/unsent-text-20261224/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)

A program that outputs one sentence, at most 160 characters: the text
message its maker wishes they had sent and never did. No explanation,
no second sentence.

## The line

> i saw your mom at the grocery store today and pretended i didn't so i wouldn't have to ask how you're doing.

108 characters, one sentence.

## Method

Thirty candidates were drafted across six families (parent, ex, old
friend, apology too late, thank-you unsaid, ordinary small moment),
each anchored to a concrete object, place, or time; generic lines with
no anchor were rejected. The top five were scored on five axes
(real-text voice, concrete moment, instant recognition, restraint,
economy), then run through a pairwise tournament. The winner beat a
dad-and-the-sink line in the final because its recipient is alive and
one text away, and the sender still could not send it: almost everyone
has dodged that exact conversation in a grocery store aisle. It was
then compressed three times (148, then 116, then 108 characters, each
count verified) to strip the scaffolding and keep the confession. The
full candidate list, scores, tournament, and compressions are recorded
in the comments of `main.ts`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/unsent-out node main.ts
```

This validates the line (one line, one sentence, at most 160
characters), writes it plus a newline to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`), and prints the line with its character count.
