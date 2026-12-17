<div align="center">

# Kiro agent for GitHub Actions

**Label an issue, get a pull request.** A reusable GitHub Actions workflow that runs [Kiro CLI](https://kiro.dev/docs/cli/headless/) in headless mode on your issues, your pull requests and your failed CI runs.

📖 [Article](https://www.playingaws.com/posts/ai-in-my-ci-cd-with-kiro/) · 🛠️ [Kiro CLI tutorial](https://www.playingaws.com/tutorials/kiro-cli-github-actions-issues-pull-requests-ci/) · ☁️ [Kiro Web tutorial](https://www.playingaws.com/tutorials/kiro-web-github-issues-and-pull-requests/) · 🇪🇸 [En español](https://www.playingaws.com/es/posts/ai-in-my-ci-cd-with-kiro/)

[![CI/CD Pipeline](https://github.com/alazaroc/kiro-agent-github-actions/actions/workflows/ci.yml/badge.svg)](https://github.com/alazaroc/kiro-agent-github-actions/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-reusable%20workflow-2088FF?logo=githubactions&logoColor=white)
![Built with Kiro](https://img.shields.io/badge/built%20with-Kiro-5A3FFF)

</div>

> This repository holds the workflow and a small JavaScript library to try it on. The library only exists so the agent has real code, tests and a CI to work with.

## What it does

| You do | The workflow does |
|---|---|
| Add the `agent-cli` label to an issue | Kiro implements it, runs the tests and opens a pull request with `Fixes #N` |
| Comment `/agent-cli <instruction>` on a pull request | Kiro pushes a new commit to that branch |
| Nothing: your CI fails on a pull request | Kiro reads the log and pushes a fix, at most twice per branch |
| Nothing: your CI fails on the default branch | It opens an issue with the end of the log and the label, so the first row takes it |

Every run leaves a comment on GitHub with the result and the Kiro credits it used, and can send a Telegram message. The workflow never merges: you review the diff and merge.

<p align="center"><img src="docs/telegram-pr-opened.webp" alt="Telegram message: pull request opened from issue #4, 2 files changed, 0.22 Kiro credits" width="460"></p>

## How it works

```mermaid
flowchart LR
    A[Label, comment<br/>or failed CI] --> B[Agent job<br/>read-only token]
    B -->|patch| C[Publish job<br/>checks the patch]
    C --> D[Push and<br/>pull request]
    C --> E[Comment and<br/>Telegram]
```

- **The agent job** checks out the code, installs your project, runs Kiro CLI with `--trust-all-tools` and returns a patch. Its token is read-only and the checkout keeps no git credentials.
- **The publish job** never runs repository code. It applies the patch to the index, rejects `.github/`, `.husky/`, symlinks, submodules and oversized patches, and pushes with a fine-grained token the agent never sees.

What the prompt asks the agent and what the jobs enforce are different things. The prompt asks it not to push or touch workflows; the jobs make it unable to.

## Use it in your repository

**1. Create two secrets** in **Settings > Secrets and variables > Actions**:

| Secret | What it is |
|---|---|
| `KIRO_API_KEY` | An API key from `app.kiro.dev` (Kiro Pro, Pro+, Pro Max or Power) |
| `KIRO_GH_TOKEN` | A fine-grained PAT for your repositories with **Contents**, **Pull requests** and **Issues** set to read and write. Do not give it **Workflows** |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Optional, for Telegram messages |

The PAT is needed because pushes and pull requests made with `GITHUB_TOKEN` do not start your CI on their own.

**2. Create the label:** `gh label create agent-cli`.

**3. Add `.github/workflows/kiro.yml`** to your default branch:

```yaml
name: Kiro

on:
  issues:
    types: [labeled]
  issue_comment:
    types: [created]
  workflow_run:
    workflows: ["CI/CD Pipeline"] # the exact name of your CI workflow
    types: [completed]

permissions: {}

jobs:
  kiro:
    uses: alazaroc/kiro-agent-github-actions/.github/workflows/kiro-agent.yml@206b728ed7dc5e7a764bd49c405a0c401013c492 # v1.0.0
    permissions:
      contents: read
      actions: read
      issues: write
      pull-requests: write
      packages: read
    with:
      node-version: "26"
      install-command: npm ci
      commit-name: YOUR_NAME
      commit-email: YOUR_EMAIL
    secrets:
      KIRO_API_KEY: ${{ secrets.KIRO_API_KEY }}
      KIRO_GH_TOKEN: ${{ secrets.KIRO_GH_TOKEN }}
      TELEGRAM_BOT_TOKEN: ${{ secrets.TELEGRAM_BOT_TOKEN }}
      TELEGRAM_CHAT_ID: ${{ secrets.TELEGRAM_CHAT_ID }}
```

> **Pin the version.** Use a release tag or, better, a full commit SHA. A reusable workflow runs with your secrets, so do not point at `@main` of a repository you do not control. If you prefer, copy [`kiro-agent.yml`](.github/workflows/kiro-agent.yml) into your repository instead.

### Inputs

| Input | Default | What it is for |
|---|---|---|
| `label` | `agent-cli` | Issue label that starts a run. Do not start it with `kiro`: Kiro Web reacts to it |
| `command` | `/agent-cli` | Comment prefix that starts a run |
| `node-version` | `26` | Node.js for the agent job. Empty to skip |
| `registry-url`, `registry-scope` | empty | Private npm registry, for example GitHub Packages |
| `ruby-version` | empty | Ruby for the agent job, if your tests need it |
| `install-command` | `npm ci` | What installs your project before Kiro runs |
| `commit-name`, `commit-email` | required | Identity of the agent's commits |
| `max-ci-fix-attempts` | `2` | Automatic CI fixes per branch |
| `kiro-cli-version` | `3.8.2` | Kiro CLI version to install |

## Try it

The [`examples/`](examples/) folder has the issues and comments I use to test the workflow in this repository, and what you should see after each one:

| Example | What it shows |
|---|---|
| [1. Issue to pull request](examples/01-issue-to-pull-request.md) | A label turns an issue into a pull request |
| [2. Change a pull request](examples/02-change-a-pull-request.md) | A `/agent-cli` comment adds a commit |
| [3. Fix a failing CI](examples/03-fix-a-failing-ci.md) | A red CI run gets an automatic fix |
| [4. A refused change](examples/04-blocked-path.md) | The publish job rejects a patch that touches `.github/` |
| [5. Kiro Web](examples/05-kiro-web.md) | The same kind of task with the `kiro` label and no workflow |

## Real runs in this repository

These are the runs behind the examples, so you can open each issue, pull request and Actions run:

| Example | Result | Time | Kiro credits |
|---|---|---|---|
| [Issue #4](https://github.com/alazaroc/kiro-agent-github-actions/issues/4) labeled `agent-cli` | [PR #5](https://github.com/alazaroc/kiro-agent-github-actions/pull/5) with the change and a test, CI green | 1 min 10 s | 0.22 |
| Label added again while PR #5 is open | A comment, Kiro does not run | 16 s | 0 |
| `/agent-cli` comment on [PR #5](https://github.com/alazaroc/kiro-agent-github-actions/pull/5) | One new commit on the branch, CI green | 51 s | 0.16 |
| A broken test on [PR #6](https://github.com/alazaroc/kiro-agent-github-actions/pull/6) | `Kiro-CI-fix: attempt 1`, CI green again | 43 s | 0.16 |
| `/agent-cli` asks to edit `.github/workflows/ci.yml` on PR #6 | Kiro refuses, no change | | 0.13 |
| `/agent-cli` asks for a symbolic link on PR #6 | Kiro creates it, **Publish** rejects the patch, nothing pushed | | 0.13 |
| [Issue #7](https://github.com/alazaroc/kiro-agent-github-actions/issues/7) labeled `kiro` (Kiro Web) | [PR #8](https://github.com/alazaroc/kiro-agent-github-actions/pull/8), then a commit after `/kiro all` | about 45 s | |

The issues and pull requests are closed without merging, and their branches deleted, so the repository stays clean. Each page keeps the conversation and the diff.

Times are the duration of the Kiro run in Actions, or the time to the pull request for Kiro Web.

## What it does not protect

- **The agent job runs your branch's code and holds the Kiro API key.** Anyone who can push a branch to the repository can reach that key. Pull requests from forks are ignored.
- **Logs end up in the prompt and, when the default branch fails, in an issue.** In a public repository that issue is public.
- **The permission check looks at who starts the run, not at who wrote the issue.** Only label issues you have read.
- **Nothing replaces reading the diff.** A green CI only confirms what your tests check.

## What it is not

- **Not an auto-merge bot.** Every change ends in a pull request that a person merges.
- **Not a Kiro Web replacement.** [Kiro Web](https://kiro.dev/docs/web/github/) works from the same issues with no workflow at all; this is for when you want the agent on your runner, with your tests, reacting to CI failures.
- **Not an official Kiro project.** For that, see [`kirodotdev-labs/kiro-action`](https://github.com/kirodotdev-labs/kiro-action).

## Run the example library

```bash
npm ci
npm run lint
npm test
```

## Learn more

- [How I Built an AI-Assisted CI/CD Loop with Kiro and GitHub](https://www.playingaws.com/posts/ai-in-my-ci-cd-with-kiro/): why, results and risks.
- [Kiro CLI + GitHub Actions: From Issues to PRs and CI Fixes](https://www.playingaws.com/tutorials/kiro-cli-github-actions-issues-pull-requests-ci/): step-by-step setup of this workflow.
- [Kiro Web + GitHub: Turn Issues into Pull Requests](https://www.playingaws.com/tutorials/kiro-web-github-issues-and-pull-requests/): the option with nothing to install.
- In Spanish: [artículo](https://www.playingaws.com/es/posts/ai-in-my-ci-cd-with-kiro/), [tutorial de Kiro CLI](https://www.playingaws.com/es/tutorials/kiro-cli-github-actions-issues-pull-requests-ci/) and [tutorial de Kiro Web](https://www.playingaws.com/es/tutorials/kiro-web-github-issues-and-pull-requests/).

---

<div align="center">

Built with [Kiro](https://kiro.dev) by [Alejandro Lázaro](https://www.playingaws.com) · [MIT License](LICENSE)

</div>
