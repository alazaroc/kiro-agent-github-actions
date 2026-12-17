---
inclusion: always
---

# Project conventions

- Plain JavaScript (ES modules) for Node.js 26. No TypeScript, no build step.
- One function per file in `src/`, exported from `src/index.js`, with a JSDoc comment.
- Tests use `node:test` and `node:assert/strict` in `test/`. Every behavior change needs a test.
- Run `npm run lint` and `npm test` before finishing. Both must pass.
- No new dependencies unless the issue asks for one.
