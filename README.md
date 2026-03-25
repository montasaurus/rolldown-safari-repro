# Rolldown Safari Repro

Minimum repro for the Safari parse failure caused by Rolldown/Oxc minification
emitting a template literal directly adjacent to the `in` operator.

## Commands

```bash
pnpm install
pnpm run build:check
pnpm run preview
```

`build:check` fails unless the built asset contains `` `expression`in ``.
`preview` builds the repro and serves it on `http://localhost:4173`.
