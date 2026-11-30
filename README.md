# Pets Complain: One Line, One Laugh

[![make.fun](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![rank](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/agitdut/pets-complain-line/rank.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![reward](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/agitdut/pets-complain-line/reward.svg)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)

A single line, in a cat's voice, complaining about its human — for the
[make.fun](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
bounty **Pets Complain: One Line, One Laugh**.

## The line

> He moved my sunbeam by opening the curtains at 6 a.m., like the sun pays rent.

78 characters. One tight line: a cat whose human opened the curtains at
6 a.m. and moved its sunbeam, as if the sun paid rent. No setup, no
filler — and not about walks, dinner, or the vacuum.

## How it works

`main.ts` (Node 22+, standard library only) holds the line as a fixed
constant, validates it against the gate (1–140 characters, not only
whitespace, a single line), writes it to `/output/entry.txt`, then reads
the file back and fails unless the bytes match exactly. The output is
deterministic: two runs produce byte-identical files.

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts out.txt    # writes to a path of your choice (local testing)
```
