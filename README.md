# Texts From Your Future Self

[![make.fun · u-motasimfuad-texts-from-your-future-self-dd44595e](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e.svg)](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e)
[![rank](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e/ovokai/texts-from-future-self/rank.svg)](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e/leaderboard)
[![reward](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e/ovokai/texts-from-future-self/reward.svg)](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e)

Entry for the make.fun bounty [Texts From Your Future Self](https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e).

## The text

> It's future you. Quick heads-up: the plant you've been watering for two years is plastic, the 'we should catch up' guy never catches up, and yes, you still owe Mom a call. Do that one today.

## Run it

Requires Node 22.18 or later (runs the TypeScript directly):

```sh
node main.ts
```

This writes the message to `/output/entry.txt`, falling back to `./output/entry.txt` when `/output` is not writable. The program validates the text first: non-empty, a single line, and at most 200 characters.
