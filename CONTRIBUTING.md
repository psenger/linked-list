# Contributing to `@psenger/linked-list`

Thank you for your interest in contributing to `@psenger/linked-list`! This guide explains how to set up your development environment, run tests and checks, and submit issues or pull requests.

## Prerequisites

- **Node.js**: `>=22.0.0` (see [.nvmrc](./.nvmrc) for the exact version used during development; run `nvm use` if you use `nvm`)
- **npm**: `>=10.9.3`

## Getting Started

1. Fork the repository and clone your fork:
   ```bash
   git clone https://github.com/<your-username>/linked-list.git
   cd linked-list
   ```
2. Switch to the recommended Node.js version (if using `nvm`):
   ```bash
   nvm use
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Development Workflow

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm test` | Run the Jest test suite with verbose output and coverage report |
| `npm run test:cover` | Run Jest with coverage |
| `npm run test:lint` | Lint source and test files with ESLint (`neostandard` / StandardJS style) |
| `npm run test:updatesnapshot` | Update Jest snapshots |
| `npm run build` | Clean `dist/` and `coverage/`, bundle `dist/index.js` with Rollup, and regenerate `README.md` |
| `npm run docs` | Regenerate `README.md` from `.README.md`, linked Markdown files, and JSDoc comments |
| `npm run clean` | Remove `coverage/` and `dist/` |

### Code Style

This project follows [JavaScript Standard Style](https://standardjs.com/) enforced via ESLint and `neostandard` (see [eslint.config.mjs](./eslint.config.mjs)) and editor formatting rules in [.editorconfig](./.editorconfig).

- Do not alter formatting configs unless part of an approved change.
- Run `npm run test:lint` before committing.

### Testing

- Add or update unit tests in `src/com/cngr/linkedlist/index.spec.js` for any bug fix or new feature.
- Ensure all tests pass (`npm test`) and maintain high test coverage.

### Documentation

`README.md` is generated from `.README.md`, `INSTALLATION.md`, `TUTORIAL.md`, `LICENSE`, and the JSDoc comments in `src/com/cngr/linkedlist/`.

- Do **not** edit `README.md` directly.
- Edit `.README.md`, the referenced Markdown files, or source JSDoc comments, then run `npm run docs` (or `npm run build`) to regenerate `README.md`.

## Submitting Issues

Before opening a new issue, please search existing issues to avoid duplicates. When opening an issue, use one of the provided GitHub issue templates:

- **Bug Report** for unexpected behavior or defects
- **Feature Request** for enhancements or new capabilities

## Pull Request Process

1. Open an issue first to discuss significant changes or new features.
2. Create a feature or fix branch off `dev`:
   ```bash
   git checkout dev
   git pull origin dev
   git checkout -b feat/your-change
   ```
3. Make your changes, including tests and documentation updates.
4. Run all checks locally and ensure they pass:
   ```bash
   npm run test:lint
   npm test
   npm run build
   ```
5. Open a pull request targeting `dev` and link the related issue (e.g., `Closes #123`).

## License

By contributing to `@psenger/linked-list`, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
