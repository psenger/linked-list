# Contributing to `@psenger/linked-list`

Thank you for your interest in contributing to `@psenger/linked-list`! This
guide is the operational contract for both **human contributors** and
**AI coding agents**, covering everything from raising an issue to releasing a
package version.

## Before you start

- Read [README.md](./README.md) for library usage and API documentation.
- Check [CHANGELOG.md](./CHANGELOG.md) for release history and conventions.
- This repository does not currently have `CODE_OF_CONDUCT.md`, `SECURITY.md`,
  `.github/CODEOWNERS`, or `AGENTS.md`. Until those files are added, follow
  the rules in this guide.
- By contributing, you agree that your contributions are licensed under the
  [MIT License](./LICENSE).

## Raising issues and logging bugs

Search existing issues before opening a new one to avoid duplicates. Use the
repository's GitHub issue templates:

- **Bug report** ([.github/ISSUE_TEMPLATE/bug_report.yml](./.github/ISSUE_TEMPLATE/bug_report.yml)):
  requires a description, minimal reproduction steps, expected vs. actual
  behavior, package version, and Node.js version (`node -v`).
- **Feature request** ([.github/ISSUE_TEMPLATE/feature_request.yml](./.github/ISSUE_TEMPLATE/feature_request.yml)):
  requires problem/motivation and proposed solution; alternatives and
  additional context are optional.

**Security vulnerabilities:** There is no `SECURITY.md` in this repository yet.
Do not disclose unpatched vulnerabilities in public issues; report them
privately to the maintainer listed in [package.json](./package.json)
(`author`).

## Feature and bug workflow

This repository uses a maintainer-led workflow without a formal
`.github/CODEOWNERS` file yet.

- **New feature:** open a feature request issue → align on scope with the
  maintainer (`@psenger`) → cut a branch off `dev` → implement with unit tests
  and JSDoc/doc updates → run local checks → open a PR targeting `dev` →
  review and merge.
- **Bug fix:** open a bug report issue → add a failing reproduction test in
  [src/com/cngr/linkedlist/index.spec.js](./src/com/cngr/linkedlist/index.spec.js)
  when applicable → cut a branch off `dev` → fix and verify → open a PR
  targeting `dev` → review and merge.
- **Dependency updates:** [Dependabot](./.github/dependabot.yml) opens weekly
  PRs for `npm` and `github-actions` targeting `dev` and assigns `@psenger`.
  Every PR triggers the [CI workflow](./.github/workflows/ci.yml).

```mermaid
flowchart LR
  Issue["Open issue (Bug/Feature)"] --> Triage["Align scope with @psenger"]
  Triage --> Branch["Cut branch off dev"]
  Branch --> Impl["Implement + unit tests + docs"]
  Impl --> PR["Open PR targeting dev"]
  PR --> CI["CI: lint, test, build"]
  CI --> Merge["Review & merge to dev"]
  Merge --> Release["Release PR/merge dev -> main + npm version"]
```

## Branching strategy, cutting branches, and commit conventions

- **Branching model:** simplified two-branch **GitFlow** (`dev` integration
  branch + `main` release branch).
- **Default branch (GitHub):** `main` (production releases and tags `v*.*.*`).
- **Integration branch:** `dev` (all feature, fix, and Dependabot PRs target
  `dev`).

### How to cut a branch

Always sync `dev` and branch off it:

```bash
git checkout dev
git pull origin dev
git checkout -b feat/<issue-number>-short-description
```

Use descriptive prefixes matching the change type: `feat/`, `fix/`, `chore/`,
or `docs/` (for example, `feat/20-ci-and-dependabot`).

### Merge strategy and GitHub ruleset parity

Live GitHub repository settings (`psenger/linked-list`):

- **Allowed merge methods:** `merge`, `squash`, and `rebase`.
- **Delete branch on merge:** `true` (GitHub automatically deletes merged PR
  head branches unless protected by a ruleset).
- **Protection on `main`:** enforced via active GitHub Ruleset `main`
  (ID `11183744`), targeting `~DEFAULT_BRANCH`. It blocks branch deletion and
  non-fast-forward pushes, requires a pull request with `1` approving review,
  dismisses stale reviews on push, requires extra approval for unattributed
  changes, and allows repository admins to bypass. `require_code_owner_review`
  is `false`.
- **Protection on `dev`:** enforced via active GitHub Ruleset `dev`
  (ID `30956637`), targeting `refs/heads/dev`. It blocks branch deletion
  (preventing `deleteBranchOnMerge` from deleting `dev` after release PRs to
  `main`) and non-fast-forward pushes, with repository admin bypass.
- **Required status checks:** none configured on `main` or `dev` yet.

### Commit conventions

Recent history uses concise imperative summaries referencing issue numbers
(e.g., `Modernize repo: ... (#18)`). Avoid generic messages like `## Change`.

## Getting started with development

### Prerequisites

- **Node.js:** `>=22.0.0` (enforced by `engines.node` in
  [package.json](./package.json); exact dev version is pinned in
  [.nvmrc](./.nvmrc) as `v22.23.1`). Run `nvm use` if you use `nvm`.
- **npm:** bundled with Node.js 22 (note: `package.json` does not pin an
  `engines.npm` range).

### Clone, install, and verify

```bash
git clone https://github.com/<your-username>/linked-list.git
cd linked-list
nvm use
npm ci
npm run test:lint
npm test
npm run build
```

### Opening a pull request

1. Confirm all changes are strictly scoped to the linked issue.
2. Ensure `npm run test:lint`, `npm test`, and `npm run build` succeed locally.
3. Push your branch and open a pull request targeting `dev`.
4. Link the issue in the PR description (for example, `Closes #20`).

## Agentic SDLC

There are currently no repository-specific agent instruction files (`AGENTS.md`,
`CLAUDE.md`, `.claude/`, or `.agent-os/`). AI coding agents working in this
repo must follow this `CONTRIBUTING.md`:

- **Autonomous actions:** inspect code/config, run local lint/test/build
  commands, create feature branches off `dev`, make surgical edits scoped to
  the linked issue, and draft PRs targeting `dev`.
- **Human-gated actions:** approving/merging PRs (especially to `main`),
  changing GitHub rulesets or repository settings, publishing to npm, and
  deleting remote branches or tags.
- **Verification before handoff:** run `npm run test:lint`, `npm test`, and
  `npm run build`, and report exact command results.

## Specs and artifacts

This repository does not use a `specs/`, `rfcs/`, or `adr/` directory. Issues
in GitHub serve as lightweight specs for planned changes.

| Artifact / path | Purpose | Status in Git |
| :--- | :--- | :--- |
| `dist/` | Rollup bundle distributed via npm | Committed |
| `README.md` | Generated from `.README.md`, linked docs, and JSDoc | Committed |
| `CHANGELOG.md` | Generated by `auto-changelog` during `npm version` | Committed |
| `coverage/` | Jest coverage reports | Gitignored ([.gitignore](./.gitignore)) |
| `node_modules/` | Installed npm dependencies | Gitignored ([.gitignore](./.gitignore)) |

## Documentation layout and naming conventions

All documentation currently lives at the repository root (no `docs/` directory
exists):

| File | Single source of truth for |
| :--- | :--- |
| [README.md](./README.md) | Generated public package docs (do **not** edit directly) |
| [.README.md](./.README.md) | Template source for `README.md` |
| [INSTALLATION.md](./INSTALLATION.md) | Installation snippet injected into `README.md` |
| [TUTORIAL.md](./TUTORIAL.md) | Tutorial snippet injected into `README.md` |
| [GRAPH.MD](./GRAPH.MD) | Graph/diagram reference |
| [CHANGELOG.md](./CHANGELOG.md) | Release notes generated by `auto-changelog` |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Contributor & agent operational contract |

**Updating generated docs:** edit [.README.md](./.README.md),
[INSTALLATION.md](./INSTALLATION.md), [TUTORIAL.md](./TUTORIAL.md),
[LICENSE](./LICENSE), or JSDoc comments in `src/com/cngr/linkedlist/`, then run
`npm run docs` (or `npm run build`) via [build-readme.js](./build-readme.js).

## Testing, quality gates, and Definition of Done

### Testing approach and commands

This repository uses **unit testing with Jest** (including snapshot support)
and **ESLint (`neostandard` / StandardJS)** for style enforcement. See
[eslint.config.mjs](./eslint.config.mjs) and [.editorconfig](./.editorconfig).

| Command | Description |
| :--- | :--- |
| `npm run ci` | Full CI sequence: `npm ci && npm run test:lint && npm test -- --ci && npm run build` |
| `npm test` | Run Jest with coverage and verbose output against `src` |
| `npm run test:cover` | Run Jest with coverage against `src` |
| `npm run test:lint` | Lint `src/com/cngr/linkedlist/*.js` with ESLint (`neostandard`) |
| `npm run test:updatesnapshot` | Update Jest snapshots in `src` |
| `npm run build` | Clean `coverage/` and `dist/`, bundle `dist/index.js` with Rollup, and rebuild `README.md` |
| `npm run docs` | Regenerate `README.md` using [build-readme.js](./build-readme.js) |
| `npm run clean` | Remove `coverage/` and `dist/` |
| `npm run precommit` | Local check script: `npm run test:lint && npm test` (not wired to a git hook) |

### CI gates

GitHub Actions ([.github/workflows/ci.yml](./.github/workflows/ci.yml)) runs on
every `push` and `pull_request` targeting `dev` or `main` using Node.js from
[.nvmrc](./.nvmrc):

1. `npm ci`
2. `npm run test:lint`
3. `npm test -- --ci`
4. `npm run build`

Do not alter lint/format configs unless part of an approved change.

### Definition of Done (DoD)

- [ ] **All** unit tests pass (`npm test`) and new behavior/bug fixes have
      tests in [src/com/cngr/linkedlist/index.spec.js](./src/com/cngr/linkedlist/index.spec.js).
- [ ] Linting passes with no errors (`npm run test:lint`).
- [ ] Build succeeds (`npm run build`).
- [ ] Documentation and generated `README.md` (if JSDoc or template files
      changed) are updated and maintained.
- [ ] Changes are surgical and strictly scoped to the linked issue.
- [ ] PR targets `dev` and links the issue (e.g., `Closes #<n>`).

## Deployment, artifact storage, and distribution

- **Artifact:** `@psenger/linked-list` (`private: false` in
  [package.json](./package.json)), shipping the `dist/` directory to the npm
  registry.
- **Automated CD pipeline:** none exists yet. Releases are executed manually by
  the maintainer from `main` after merging `dev` into `main`.
- **Versioning scripts** in [package.json](./package.json):
  - `preversion`: runs `npm run test:lint && npm test`.
  - `version`: runs `npm run build`, stages `dist` and `README.md`, runs
    `auto-changelog -p`, and stages `CHANGELOG.md`.
  - `postversion`: runs `git push && git push --tags`.
- **Post-release sync:** merge `main` back into `dev` so the integration branch
  stays up to date with the release commit and tag (matching `v1.1.0` history).
- **Distribution:** consumers install the published package from npm
  (`npm install @psenger/linked-list`).
