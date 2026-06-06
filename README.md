# 🌿 cozy-dialogue

A [Claude](https://claude.com/claude-code) skill for writing **soft, warm, funny character dialogue in the style of Animal Crossing** — single lines or full multi-character scenes.

It was reverse-engineered from ~480 real in-game interactions (the corpus lives in [`data/`](data/animal_crossing_dialogue.csv)), distilled into the moves that make the writing feel *lovable, natural, and fun*: talk to the player by name, turn every complaint into warmth, let caring leak out sideways, make small things huge, comedy from a character's own gentle absurdity (never cruelty), speech-not-prose, feather-light stakes, and a signature tic.

## Install

```bash
npx github:OtherdaysStudio/cozy-dialogue
```

That copies the skill into `~/.claude/skills/cozy-dialogue/`. Restart Claude Code if it's open, then:

- type `/cozy-dialogue`, or
- just ask for cozy, Animal-Crossing-style dialogue (it triggers on requests like *"write some villager dialogue"*, *"give this NPC a cozy voice"*, *"two characters chatting"* — even if Animal Crossing is never named).

To update later, run the same command again. To install into a non-default config dir, set `CLAUDE_CONFIG_DIR`:

```bash
CLAUDE_CONFIG_DIR=/path/to/.claude npx github:OtherdaysStudio/cozy-dialogue
```

## What it does

**Single lines** — greetings, weather/time-of-day, holidays, letters, favors, reactions:

> "Bah, mornin', \[player]... rain again. In my day we just got wet and liked it! ...Ah, who'm I kiddin' — grab the dry bench by me, kiddo. I saved ya the spot."

**Multi-character scenes** — two personalities colliding over something trivial, with an optional three-options player pull-in and a deflating close:

> **Peppy Villager:** "\[player]! Okay so I just decided — a hot dog is TOTALLY a sandwich! Right?!"
> **Lazy Villager:** "Mmh... no. ...The bread's connected. On the bottom. ...S'a rule."

It also generalizes the voice beyond Animal Crossing — a pet rock's goodbye, a lighthouse's farewell to its ships, any cute-game character.

## What's inside

| Path | What it is |
|------|------------|
| [`SKILL.md`](SKILL.md) | The craft: the 8 core moves, the word/punctuation toolkit, single-line and multi-line recipes, the token system, and failure-mode self-checks. |
| [`references/voices.md`](references/voices.md) | Per-character cheat sheets for all 8 personality types + 9 special NPCs (Cranky, Lazy, Peppy, Snooty, Sisterly, Smug, Resetti, Blathers, Isabelle, Tom Nook, and more) — signatures, verbal tics, energy registers, exemplar lines. |
| [`data/animal_crossing_dialogue.csv`](data/animal_crossing_dialogue.csv) | The 484-interaction source corpus the skill was built from, used as the ground truth for style. |
| [`evals/evals.json`](evals/evals.json) | The test prompts used to develop and tune the skill. |

## Tokens

The skill writes with placeholder tokens you swap for real values: `[player]` (the reader), `[catchphrase]` (the speaker's personal tag-word), `[villager]` (the speaker's name in letters), plus situational ones like `[item]`, `[food]`, `[town]`.

## License & attribution

The skill, installer, and documentation are MIT licensed (see [`LICENSE`](LICENSE)).

The bundled corpus in `data/` is dialogue text scraped from the [Animal Crossing Fandom wiki](https://animalcrossing.fandom.com/wiki/Category:Dialogues); Animal Crossing and its characters are © Nintendo. That data is included only as a research/reference corpus for studying the writing style, under fair-use terms — it is not original content and is not covered by this repo's MIT license.
