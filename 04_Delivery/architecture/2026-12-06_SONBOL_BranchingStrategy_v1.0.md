# SONBOL - Branching, Commit and Pull Request Strategy

## Branches

| Branch | Purpose | Lifetime |
|---|---|---|
| `main` | Always deployable; matches production | Permanent |
| `feature/<topic>` | One feature or fix | Deleted after merge |
| `docs/<topic>` | Documentation only | Deleted after merge |
| `snapshot/<name>` | Frozen copy kept for reference (for example `snapshot/farmer-prototype-v1`) | Permanent, never merged |

`main` receives work only through a pull request, with the author asking one teammate to read it. Direct pushes to `main` are for the repository owner's urgent fixes only.

## Commits

- Imperative, specific, one idea per commit: `Add G5 deposit check`, not `update` or `changes`.
- The first line stays under about 72 characters; the body explains why when the change is not obvious.
- Never commit secrets, `.env`, `.pglite`, `.next` or `node_modules` (all are in `.gitignore`).
- Documentation commits state which guideline section they complete.

## Pull requests

A pull request description states: what changed, why, which requirement or guideline item it serves, how it was checked, and what is deliberately left out. A reviewer approves or asks for a change. This is the evidence trail the guidelines ask for under "commit history and documentation".

## Honest state of this repository

The history at the time of writing is 39 commits on `main` plus one long-lived `snapshot` branch. There are **no pull requests on record** and the documentation was not developed through review. From now on, documentation changes should go through `docs/<topic>` branches with a pull request so that the process described above is actually visible.
