## What and why

## QC

- Checked (how, result):
- **Not checked** (and why; write "not checked: <why>", do not leave it empty):

## Docs updated

## Before merging

- [ ] Branch is named `<type>/<slug>` (feat, fix, chore, docs, refactor, test, perf, hotfix)
- [ ] One feature, one PR: no other open PR holds part of this feature
- [ ] Cut from up-to-date `master`; `git log --oneline origin/master..HEAD` shows only this PR's commits
- [ ] `pnpm clean:cache` was run before the last check run
- [ ] `pnpm lint`, `pnpm typecheck` and `pnpm build` pass locally
- [ ] CI is green
