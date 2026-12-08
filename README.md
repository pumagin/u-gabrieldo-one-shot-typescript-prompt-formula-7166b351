# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/competitions/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/pumagin/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/competitions/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/pumagin/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/competitions/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A small TypeScript program that writes a reusable prompt formula — the text a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in one shot.

## How it works

Run it with Node 22+:

```sh
node main.ts
```

It writes the formula to `out/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when set — an absolute path is used as-is, a relative one is resolved from the repository root).

## The formula

The formula sets the agent's role (senior TypeScript engineer), names non-negotiable constraints (strict mode, no `any` / `as any` / `@ts-ignore` / non-null `!`, typed errors, tests per feature, a build + lint + test gate with zero warnings), gives a verification loop (re-read the spec, run end-to-end as the user, list PASS/FAIL checks, fix and re-run until all pass), and stays reusable across projects through `[APP]`, `[USER]`, `[STACK]` and `[FEATURES]` placeholders.

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `z9221bm1`
