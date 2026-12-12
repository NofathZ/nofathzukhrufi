# CLAUDE.md

Personal portfolio site for Nofath Zukhrufi Haideal. Next.js 16 (**Pages Router**), React 19, TypeScript 6, SCSS modules (fonts via `next/font`). Package manager: **pnpm** (version pinned in `package.json` `packageManager`), Node from `.nvmrc`.

@AGENTS.md

## Where code goes

- `pages/` — routes. `pages/projects/[slug].tsx` renders one page per entry in `data/projects.ts`.
- `components/` — shared UI (`Navbar`, `Footer`, `Layout`).
- `data/` — site content. New content goes here, not typed into a page. Projects and their case-study text live only in `data/projects.ts` (array order sets the 01, 02, 03 numbering and the "next project" link; `featured` projects come first and get a large card). Name, intro, experience, focus areas and links live in `data/profile.ts`. To add a project, add one entry to `data/projects.ts`; the home page and `/projects/<slug>` pick it up. Screenshots go in `public/projects/` and are set with the `image` field.
- `styles/` — SCSS modules and globals.
- The Next.js docs for this version are in `node_modules/next/dist/docs/` (`02-pages/` for the Pages Router). Read the relevant page before writing Next.js code.

## Conventions

- Styling is SCSS modules. Colours, spacing and fonts are CSS variables in `styles/globals.scss`; use them instead of hard-coded values. The pages no longer use Bootstrap. Don't add a UI or CSS library without asking.
- Prefer `Edit` over `Write` when modifying existing files.
- Don't add backwards-compat shims, "removed" comments, or speculative abstractions.
- Don't write feature flags for one-shot changes.
- Don't add comments that restate the code. Only comment the non-obvious WHY.
- Fix lint and type errors at the root. Don't silence them with `// @ts-ignore`, `// @ts-expect-error`, `as any` or `// eslint-disable-next-line`, unless the type is genuinely external/untyped, and then add a one-line comment saying why. `react/no-unescaped-entities`: use `&apos;` / `&quot;`, don't disable the rule.

## Build & verify

- `pnpm lint`, `pnpm typecheck` and `pnpm build` must pass before any commit. CI (`.github/workflows/ci.yml`) runs the same three.
- **Clear the caches before every check run.** A check on top of a stale cache can pass or fail for a condition that no longer exists. Run `pnpm clean:cache` before `pnpm lint`, `pnpm typecheck`, `pnpm build` or a QC run, and again after switching branch or pulling. Stop a running dev server first (it serves from `.next`). Say in the report that the caches were cleared.
- **QC by running the dev server** (`pnpm dev`) and exercising the change in the running app, at phone width as well as desktop for any UI change. Report what was checked and what was not.
- **QC is documented, and honest.** Report what was checked, how, the result, and what was skipped or could not be verified (and why). Never claim a check that was not run.
- The `Security` workflow (`.github/workflows/security.yml`: `pnpm audit`, gitleaks, Semgrep): the secret scan blocks, the audit and Semgrep are warn-only for now. Read their warnings on a PR, and do not add a dependency with a known high or critical advisory.

## Workflow rules

1. **Never read, edit, `source` or print an `.env*` file with real values** unless the user explicitly asks. Never commit a secret; gitleaks fails CI on one.
2. **Confirm before `git commit` and `git push`.** Never run either without the user's go-ahead for that specific action.
3. **Update every doc a change touches, in the same commit.** Before committing, `git grep` the docs for what you changed (names, commands, paths, behaviour) and update everything that mentions it: `README.md`, `CLAUDE.md`, `AGENTS.md`, `.claude/agents/*.md`, `.github/` templates and code comments. When reporting, list the docs you updated.
4. **Work only on the branch that is checked out.** Make no change on any other branch without the user's explicit permission for that branch: no edit, commit, cherry-pick, merge, rebase, reset, stash, push or delete there, and no `git worktree` or second clone used to edit it. Reading another branch (`git log`, `git diff`, `git show`) and `git fetch` are fine. Switching the checked-out branch is itself a change: do it only when asked, and say what happens to uncommitted work.
5. **Changes reach `master` by pull request.**
   - **Branch names**: `<type>/<slug>`. `type` is one of `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `perf`, `hotfix` (the same word as the commit and PR title prefix: `feat: …`, `fix: …`). `slug` is lowercase kebab-case, 2 to 5 words that say what the change is (`feat/project-case-study-page`, `chore/ci-workflows`). `feat` is a user-visible addition, `fix` a bug fix; everything with no user-visible effect is `chore` or its narrower form. One concern per branch. Rename a non-matching branch (`git branch -m`) before opening the PR.
   - **One feature, one branch, one PR.** Its phases and follow-ups are commits on that branch, never a chain of PRs. A fix the feature needs is a commit in that PR; any other fix is its own `fix/` branch.
   - **Where a branch starts**: an up-to-date `origin/master`. Check before opening: `git log --oneline origin/master..HEAD` lists only this PR's own commits.
   - **Opening it**: when the work is finished and verified (lint, typecheck, build and QC done), prepare the PR. Title like the commit. Body from `.github/pull_request_template.md`, every section filled (write "not checked: <why>" rather than leaving one empty). Opening it pushes the branch, so rule 2 applies: ask once, "commit, push and open the PR?"; that one yes covers the commit, the push and the PR for this branch. With `gh`: `gh pr create --base master --title "<title>" --body-file <file>`.
   - **Direct push to `master`**: `master` is the live site. If the user asks to commit or push straight to `master`, warn once that it skips the PR and lands before CI has run, and ask for confirmation. Only after an explicit yes for that push, run it. Never force-push `master`.

## Don't

- Don't add a dependency without asking. If one seems needed, stop and say why.
- Don't install agent skills in bulk (`npx skills add` of a whole pack). Add one to `.claude/skills/` only when it is necessary and will be used: read its `SKILL.md` and scripts first (no installs of other skills, no credentials, no unexpected network or file writes) and check it is for this stack.
