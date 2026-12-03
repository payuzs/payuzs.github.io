---
title: Architecture & Packages
description: How payuzs separates shared core primitives from provider-specific adapters.
---

`payuzs` is organized as a modular monorepo with zero external runtime dependencies. All cryptography and HTTP requests rely on standard Web APIs (`crypto.subtle` / `fetch` with `AbortSignal.timeout`) plus a pure-TypeScript MD5 helper for legacy provider signatures.

## Packages

| Package | Subpath Export | Responsibility |
| --- | --- | --- |
| `@payuzs/sdk` | `@payuzs/sdk` | Umbrella package re-exporting all providers and core helpers |
| `@payuzs/click` | `@payuzs/sdk/click` | Click checkout URLs, return parsing, Merchant Shop API, and webhooks |
| `@payuzs/core` | `@payuzs/sdk/core` | Shared error classes, `PayuzsHttpClient`, crypto (`md5`, `sha1`, `sha256`, `hmacSha256`), and interfaces |

## Design Principles

1. **Zero external runtime dependencies:** Reduces supply-chain risk and runs across Node.js, Bun, Deno, and edge runtimes.
2. **Tree-shakeable dual builds:** Published with `"sideEffects": false`, dual ESM (`.mjs`) and CJS (`.cjs`) outputs, and full `.d.mts` / `.d.cts` type declarations.
3. **Strict separation of concerns:** Shared HTTP/crypto/error primitives stay in `@payuzs/core`; each provider adapter stays self-contained in its own package.
4. **Placeholder-only examples:** Documentation and test fixtures never include real merchant secrets, keys, or tokens.
