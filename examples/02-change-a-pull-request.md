# 2. Change a pull request with a comment

On the pull request from example 1, write this comment:

```text
/agent-cli Add a test for negative input: formatDuration(-5) should throw a RangeError.
```

## What you should see

- One new commit on the same branch, `fix: apply the requested change`.
- The CI running again on the pull request.
- A comment from the workflow with the result and the credits.

Comments that do not start with `/agent-cli`, and comments from bots, start nothing.

In this repository: [PR #5](https://github.com/alazaroc/kiro-agent-github-actions/pull/5).
