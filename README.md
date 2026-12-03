# TypeScript Exam

Ten small files in `src/` are missing their types. Read the `TODO` comment at the
top of each file and add the correct types so the tests pass. Test names show
their points, e.g. `Q1: addTwoNumbers should take (a: number, b: number) (5 pts)`. Total: 100.

## Rules
- Only edit files in `src/`. Keep the file and export names unchanged.
- Don't edit `tests/`, `scripts/` or `.github/` — the instructor will check your git diff.
- No explicit `any`, `@ts-ignore` or `@ts-nocheck`.
- Types must match **exactly**. Don't add extra fields to object types (e.g. no `email` on a
  user that only needs `name`), and don't use a wider type like `string` where a specific
  set of values is expected. `interface` vs `type` and `Array<T>` vs `T[]` are both fine.

## Run
```bash
npm install
npm test          # type-checks your code against tests/ ; a failing test shows why
npm run score     # totals your points from results.json
```
Push your work: GitHub Actions runs the same tests (Actions tab -> green check or red X ->
click the run for details; the job summary shows your score).
