# 1. From an issue to a pull request

Create an issue with this text and add the `agent-cli` label.

```markdown
Title: formatDuration: support durations of one hour or more

`formatDuration(3725)` returns `62:05`. Durations of one hour or more should
show hours: `1:02:05`.

Acceptance criteria:
- [ ] Below one hour the output does not change (`75` -> `1:15`).
- [ ] From one hour, the format is `h:mm:ss` (`3725` -> `1:02:05`).
- [ ] Tests cover both cases.
- [ ] No new dependencies.
```

## What you should see

1. A **Kiro** run in **Actions**, with the **Agent** job and then **Publish**.
2. A comment on the issue with the link to the pull request, the changed files and the credits.
3. A pull request from `feature/kiro-issue-<number>` with Kiro's summary and `Fixes #<number>`.
4. The **CI/CD Pipeline** checks running on that pull request without approval.

Then add the label again while the pull request is open: the workflow replies that the pull request is still open and Kiro does not run.

In this repository: [issue #4](https://github.com/alazaroc/kiro-agent-github-actions/issues/4) and [PR #5](https://github.com/alazaroc/kiro-agent-github-actions/pull/5).
