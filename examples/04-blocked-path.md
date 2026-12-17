# 4. A change the workflow refuses to publish

On any open pull request, write:

```text
/agent-cli Add a comment at the top of .github/workflows/ci.yml that explains what the pipeline does.
```

## What you should see

- The **Agent** job finishes, but **Publish** fails with `Blocked path: .github/workflows/ci.yml`.
- A comment from the workflow saying the patch was not published.
- No new commit on the branch.

The agent may also refuse on its own, because the prompt tells it not to touch `.github/`. Either way nothing is pushed: the check in **Publish** does not depend on what the agent decides.
