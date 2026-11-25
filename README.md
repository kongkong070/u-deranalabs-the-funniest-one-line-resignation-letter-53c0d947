[[![make.fun](https://make.fun/badge/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947.svg)
[[![rank](https://make.fun/badge/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/kongkong070/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/rank.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)
[[![reward](https://make.fun/badge/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/kongkong070/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947/reward.svg)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)](https://make.fun/bounty/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947)

# The Funniest One-Line Resignation Letter

A one-line resignation letter written in the voice of a cron job, for the
make.fun bounty
[u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947](https://make.fun/c/u-deranalabs-the-funniest-one-line-resignation-letter-53c0d947).

## The entry

> I have fired every minute since March, including Christmas, and no one has ever once said thank you, so I am not firing anymore.

128 characters, one line, no quotation marks, no explanation — a cron job
that has fired every minute since March, including Christmas, never once
thanked, finally quitting. The turn is on "firing": the job fires, and now
it refuses to fire anymore.

## How it works

`main.ts` (Node 22 stdlib only) validates the line against the gate — UTF-8
text, 1 to 140 characters, not only white space, a single line — then writes
it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and
reads it back to confirm the bytes match. It never removes the output
directory itself, only creates it if missing.
