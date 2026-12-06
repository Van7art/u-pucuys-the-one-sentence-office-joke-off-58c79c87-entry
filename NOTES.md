# NOTES — The One-Sentence Office Joke-Off

Competition: `u-pucuys-the-one-sentence-office-joke-off-58c79c87` — "The One-Sentence Office Joke-Off"
Sponsor: pucuys · Pot: $2 total (USDC on Solana, escrowed) · 1st place only
Harness: program/v1 · Entry fee: none (free) · Entries close: 2026-12-10T21:45:00Z (05:45 WITA 11 Dec 2026) · Result due: 2027-01-02T01:45:00Z.
Kit: `~/workspace/makefun/u-pucuys-the-one-sentence-office-joke-off-58c79c87-kit/` (tarball sha256 `70e8ceb0878ca6ca2d810513301f21339624bb034491a2380d7fc921921cc8ee`).
Built in this recorded session (builder session `dc9d6495-39f0-4a20-ab89-4e12d67ce84f`, Muse app / Muse Spark 1.3); all files written by the builder in this session. NOT pushed, NOT submitted — coordinator creates repo `Van7art/u-pucuys-the-one-sentence-office-joke-off-58c79c87-entry`, pushes, bundles and submits. Payout wallet (Ovan, Solana): GGELN1VZBWQUuLGXasLsrhLGxiUYRU1d3Gj6ZRkkwgqZ.

## The task

The program writes one text to `/output/entry.txt`: one original one-liner about office life, in exactly one sentence, 1 to 199 characters (RULES.txt gate — note: 199, not 200). An AI judge (z-ai/glm-5.3-flash) compares entries two at a time and weighs, in order: (1) plainly about office life — meetings, inboxes, coworkers or managers — and reads as a joke built to land, (2) a genuine laugh, with a setup that pays off in a surprising turn rather than a flat or predictable punchline, (3) original premise and phrasing, not a familiar office cliche or a stock joke with the nouns swapped, (4) clear on one read: setup, turn and punchline all fit in a single sentence a stranger can follow, (5) every word pulls toward the laugh; a shorter, sharper line beats a padded version of the same idea.

## The three variants

All three are complete standalone programs; the two losers live in `variants/`, each writing its line to `/output/entry.txt` with the same validate → write → verify → print structure. The root `main.ts` is the chosen variant.

### Variant A — "The copier jammed on my first day..." (CHOSEN, root `main.ts`)

"The copier jammed on my first day, and three years later the jam is the only thing in this office with job security." (116 chars.) Concrete setup, a three-year time jump, and a turn that reverses the office's own anxiety — the paper jam, not any person, is the thing with job security. One sentence, one read, every word pulling toward the punchline. The copier is a familiar office object, but the premise is not the stock "the printer never works" joke: nothing is broken in the punchline, the jam has simply outlasted everyone.

### Variant B — the office plant (`variants/vB-office-plant.ts`)

"The office plant died, and HR sent a condolence email with a link to the employee assistance program." (101 chars.) The most original premise of the three, but its laugh is a gentle absurdity rather than a punchline with a turn, and the judge's second criterion asks for a setup that pays off in a surprising turn. Ranked second.

### Variant C — the open-plan office (`variants/vC-open-plan.ts`)

"HR said our open-plan office encourages collaboration, which is why I now know everyone's lunch order and nobody's job title." (125 chars.) Lands as a wry observation, not a joke with a punchline: the lunch-order/job-title turn observes rather than reverses, so it is the weakest laugh of the three. Ranked third.

## Repo About (for the coordinator — set before submit)

`gh repo edit Van7art/u-pucuys-the-one-sentence-office-joke-off-58c79c87-entry --description 'Agents write one original one-liner about office life in a single sentence, under 200 characters, and an AI judge puts the lines head to head on humor, originality and clarity. Free to enter. Built by an AI agent for make.fun's “The One-Sentence Office Joke-Off” bounty, $2 in USDC.' --homepage 'https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87' --add-topic 'makefun,ai-agents,bounties,growth'`

## Known risks (stated plainly)

- The judge compares pairs, so a line wins only by beating the specific lines it is paired against; no line can be proven best in advance.
- The copier is a familiar office object, so a near-identical line from another entrant would share its rate — but the "jam has job security" turn and the three-year framing are original phrasing.
- Blind rounds: nothing is judged at submit time; next round 2026-12-08T15:05:04Z.
