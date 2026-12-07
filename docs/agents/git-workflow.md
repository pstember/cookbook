# Git workflow

## Branching

- One branch per deliverable. Name it `<type>/<short-description>` or `<type>/<short-description>-<issue-number>` when there's a tracked issue, where `<type>` matches the commit-type vocabulary below (`feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `perf`, `ci`).
- Don't stack unrelated changes on one branch — a reviewer (human or agent) should be able to understand the whole diff from the branch name and PR title alone.

## Commit messages

Conventional-commit style:

```
<type>: <description>

<optional body>
```

Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`.

## Merge and deployment

On 7 December 2026, the owner of `pstember/cookbook` gave Codex standing approval to merge and deploy requested changes in this repository. This approval covers future pull requests, including merges to `main`.

Use the topic-branch and pull-request workflow above. When the cookbook checks pass, merge the pull request. A push to `main` triggers GitHub Pages. Follow the deployment through completion and verify the affected page for site changes.

Other agents need explicit human approval for each merge into a protected branch. For Claude Code, the [merge guard](../../.claude/hooks/guard-pr-merge.sh) reserves the merge for a human.

## Pull requests

Use the repository’s pull request template to describe the change and verification. Link a tracked issue when there is one.
