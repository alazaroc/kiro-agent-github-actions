# 3. Let the CI fix itself

Break the code on a branch and open a pull request:

```bash
git switch -c try/broken-slugify
sed -i.bak '/u0300/d' src/slugify.js && rm src/slugify.js.bak
git commit -am "refactor: simplify slugify"
git push origin try/broken-slugify
gh pr create --fill
```

`slugify` no longer removes accents, so `Cómo` becomes `c-mo` and the test fails.

## What you should see

1. **CI/CD Pipeline** fails on the pull request.
2. A **Kiro** run starts on its own, reads the failed log and pushes a commit `fix: make CI pass on try/broken-slugify` with a `Kiro-CI-fix: attempt 1` line.
3. The CI runs again and passes.

If a fix does not make the CI pass, the workflow tries once more. After two `Kiro-CI-fix:` commits on the branch it stops and comments that a person has to look at it.

In this repository: [PR #6](https://github.com/alazaroc/kiro-agent-github-actions/pull/6).
