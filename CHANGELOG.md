# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-06-22

### Added

- `v4()` — random UUID v4 via `crypto.getRandomValues`.
- `v7(timestamp?)` — time-ordered UUID v7 (48-bit ms timestamp + random),
  lexicographically sortable; optional pinned timestamp.
- `validate(uuid)` — versions 1–8 (correct variant) plus NIL/MAX,
  case-insensitive; doubles as a type guard.
- `version(uuid)` — the version digit, `0` for NIL, or `null` if invalid.
- `parse(uuid)` / `stringify(bytes)` — 16-byte conversions; `NIL` and `MAX`
  constants.
- RFC 9562 version/variant bits; isomorphic (Node 18+, Deno, Bun, browsers).
- ESM + CJS builds, types, and CI across Node 18 / 20 / 22.
