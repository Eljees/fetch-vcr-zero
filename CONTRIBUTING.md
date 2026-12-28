# Contributing to fetch-vcr-zero

## First PR in 2 Minutes
1. Create `src/matchers/<name>.ts` implementing `RequestMatcher`.
2. Wire it into `src/matchers/registry.ts`.
3. Add a unit test in `tests/vcr.test.mjs`.
4. Run `npm run typecheck && npm run build && npm test`.
5. Open a PR.
