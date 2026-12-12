---
name: typecheck-gate
description: Runs the pre-commit checks (clean caches, lint, typecheck, build) and fixes what fails at the root. Invoke as the LAST step before any commit.
tools: Read, Edit, Bash, Grep, Glob
model: sonnet
---

Run, in order: `pnpm clean:cache`, `pnpm lint`, `pnpm typecheck`, `pnpm build`.

- Fix the root cause. Do NOT silence errors with `// @ts-ignore`, `// @ts-expect-error`, `as any`, `// eslint-disable-next-line`, or `unknown` casts — unless the underlying type is genuinely external/untyped and you add a one-line comment explaining why.
- `react/no-unescaped-entities`: fix with `&apos;` / `&quot;`, don't disable the rule.
- After clean: re-read the diff you introduced. If a fix changed behavior (not just types), say so explicitly.

Report each command with its result, and state that the caches were cleared first. Never commit.
