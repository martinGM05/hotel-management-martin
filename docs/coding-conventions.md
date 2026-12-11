# Backstage coding conventions

Before opening a PR, run the same commands as the **Code quality** workflow:

    pnpm run lint
    pnpm run check:lint-policy
    pnpm run typecheck
    pnpm test

## What each check proves

- **Oxlint** checks application routes, shared source, stories, tests and scripts.
  The correctness category catches issues such as unreachable code; the TypeScript
  and React plugins also reject explicit `any` (use `unknown` and narrow it) and
  list items without a `key` (use a stable record ID). Warnings fail the command.
  Generated Next.js files, dependencies and installed tool skills are not authored
  sources and are outside those directories. There are no per-file exceptions.
- **Lint policy probe** runs the project lint command against two temporary files
  in turn: an exported type alias with `unknown` must pass; changing it to `any`
  must return exit 1 and name `no-explicit-any`. The probe removes its fixtures.
- **TypeScript** checks types across files, including component props, under
  `strict: true`. Passing lint is not a substitute for this check.
- **Review** English identifiers, comments, test names and translation keys.
  Put translatable interface text in typed Spanish and English catalogs. Language
  names in the selector are endonyms: “Español” and “English” stay the same in
  both locales. Neither lint nor typechecking proves the translations are good.

## Examples from the staff directory

| Concern | Avoid | Prefer |
| --- | --- | --- |
| Component responsibility | Have a staff card look up its own assignment. | Pass the card a typed staff member and render it; keep lookups in the page or use case. |
| Server/client boundary | Mark the whole directory `'use client'` to support search. | Read search parameters on the server. A GET form supports shareable results without client state. |
| Error handling | Use `catch { return [] }` so a failed lookup looks like an empty hotel. | Use an empty result only for a successful lookup with no matches. Handle expected failures explicitly and propagate unexpected ones. |

For a genuine lint exception, narrow the suppression to the offending line and
explain why the rule does not apply. Do not disable a whole category to pass CI.
