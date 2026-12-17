# 5. The same kind of task with Kiro Web

Kiro Web does not need this workflow. Install the **Kiro Agent** GitHub App on the repository, create an issue with this text and add the `kiro` label.

```markdown
Title: truncate: accept a custom suffix

`truncate` always ends cut text with `…`. Add an optional third parameter with
the suffix to use, keeping `…` as the default.

Acceptance criteria:
- [ ] `truncate('a longer sentence', 9)` still returns `a longer…`.
- [ ] `truncate('a longer sentence', 10, '...')` returns `a longe...`, 10 characters in total.
- [ ] Tests cover both cases.
```

## What you should see

- A reply from Kiro Agent on the issue and a session in `app.kiro.dev`.
- A pull request opened by Kiro, with the **CI/CD Pipeline** checks running on it.
- On that pull request, `/kiro fix` in a review conversation or `/kiro all` in a comment push new commits.

If the CI fails on a pull request that Kiro Web opened, the Kiro CLI workflow of this repository tries to fix it too, like any other pull request from the repository.

In this repository: [issue #7](https://github.com/alazaroc/kiro-agent-github-actions/issues/7) and [PR #8](https://github.com/alazaroc/kiro-agent-github-actions/pull/8).
