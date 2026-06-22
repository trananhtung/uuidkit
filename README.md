# uuidkit

[![All Contributors](https://img.shields.io/badge/all_contributors-1-orange.svg?style=flat-square)](#contributors-)

> Tiny, **isomorphic** UUID toolkit — crypto `v4` and **time-ordered `v7`**, plus `validate`, `version`, `parse`, and `stringify`. **Zero dependencies**.

[![CI](https://github.com/trananhtung/uuidkit/actions/workflows/ci.yml/badge.svg)](https://github.com/trananhtung/uuidkit/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@billdaddy/uuidkit.svg)](https://www.npmjs.com/package/@billdaddy/uuidkit)
[![bundle size](https://img.shields.io/bundlephobia/minzip/@billdaddy/uuidkit)](https://bundlephobia.com/package/@billdaddy/uuidkit)
[![types](https://img.shields.io/npm/types/@billdaddy/uuidkit.svg)](https://www.npmjs.com/package/@billdaddy/uuidkit)
[![license](https://img.shields.io/npm/l/@billdaddy/uuidkit.svg)](./LICENSE)

You need a UUID and you need it to work in Node, the browser, and the edge — and
increasingly you want **v7**, the time-ordered format that makes great database
keys. `uuidkit` does both `v4` and `v7` over the Web Crypto RNG, with the
validate/parse helpers you reach for. **Zero dependencies**.

```ts
import { v4, v7 } from "@billdaddy/uuidkit";

v4(); // "f47ac10b-58cc-4372-a567-0e02b2c3d479"  (random)
v7(); // "018f8e7a-1c2d-7abc-8def-0123456789ab"  (time-ordered, sortable)
```

## Why uuidkit?

- **v4 and v7.** Random when you want unpredictability, **v7** when you want keys
  that sort by creation time (better index locality than random UUIDs).
- **Isomorphic & secure.** Backed by `crypto.getRandomValues` — identical in
  Node 18+, Deno, Bun, and browsers. No `Buffer`, no Node `crypto` import.
- **The helpers you actually use.** `validate` (versions 1–8 + NIL/MAX),
  `version`, and byte-level `parse` / `stringify`.
- **RFC 9562 correct.** Proper version and variant bits.
- **Zero dependencies**, ESM + CJS + types, tree-shakeable.

## Install

```bash
npm install @billdaddy/uuidkit
# or: pnpm add @billdaddy/uuidkit  /  yarn add @billdaddy/uuidkit  /  bun add @billdaddy/uuidkit
```

## Generate

```ts
import { v4, v7 } from "@billdaddy/uuidkit";

v4();          // random UUID v4
v7();          // UUID v7 for "now"
v7(timestamp); // pin the millisecond timestamp (tests, backfills)
```

UUID v7 packs a 48-bit Unix-millisecond timestamp into the high bits, so the
strings sort chronologically:

```ts
[v7(3000), v7(1000), v7(2000)].sort();
// → the 1000, 2000, 3000 order
```

## Validate & inspect

```ts
import { validate, version } from "@billdaddy/uuidkit";

validate("f47ac10b-58cc-4372-a567-0e02b2c3d479"); // true
validate("not-a-uuid");                            // false
version("018f8e7a-1c2d-7abc-8def-0123456789ab");   // 7
version("nope");                                   // null
```

`validate` accepts versions 1–8 with the correct variant bits, plus the special
NIL and MAX UUIDs.

## Bytes

```ts
import { parse, stringify, NIL, MAX } from "@billdaddy/uuidkit";

parse("00000000-0000-0000-0000-000000000000"); // Uint8Array(16)
stringify(bytes);                               // canonical 8-4-4-4-12 string
NIL; // "00000000-0000-0000-0000-000000000000"
MAX; // "ffffffff-ffff-ffff-ffff-ffffffffffff"
```

## Pairs well with

| Need | Use |
| --- | --- |
| Shorter random / sortable ids (nanoid, ULID) | [`@billdaddy/idkit`](https://www.npmjs.com/package/@billdaddy/idkit) |
| Base64URL-encode a UUID's bytes | [`codeckit`](https://www.npmjs.com/package/codeckit) |

## Contributors ✨

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind are welcome — code, docs, bug reports, ideas, reviews! See the [emoji key](https://allcontributors.org/docs/en/emoji-key) for how each contribution is recognized, and open a PR or issue to get involved.

Thanks goes to these wonderful people:

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/trananhtung"><img src="https://avatars.githubusercontent.com/u/30992229?v=4?s=100" width="100px;" alt="Tung Tran"/><br /><sub><b>Tung Tran</b></sub></a><br /><a href="https://github.com/trananhtung/uuidkit/commits?author=trananhtung" title="Code">💻</a> <a href="#maintenance-trananhtung" title="Maintenance">🚧</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

## License

[MIT](./LICENSE) © Tung Tran
