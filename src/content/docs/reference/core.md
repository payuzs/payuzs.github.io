---
title: Core Utilities & Errors
description: Shared cryptographic helpers, HTTP client, and error classes in @payuzs/core.
---

`@payuzs/core` (also exported at `@payuzs/sdk/core`) provides shared primitives used across all `payuzs` provider packages.

## Cryptographic Helpers

- `md5(input: string): string` — Pure TypeScript MD5 digest (hex) used for providers like Click without Node `crypto` dependencies.
- `sha1(input: string): Promise<string>` — Web Crypto SHA-1 hex digest.
- `sha256(input: string): Promise<string>` — Web Crypto SHA-256 hex digest.
- `hmacSha256(key: string, data: string): Promise<string>` — Web Crypto HMAC-SHA256 hex digest.

## Error Hierarchy

- `PayuzsError` — Base error class extending `Error`.
- `PayuzsApiError` — HTTP/network failure carrying `statusCode` and `responseBody`.
- `PayuzsSignatureError` — Signature verification error.

## `PayuzsHttpClient`

Thin wrapper around `globalThis.fetch` using `AbortSignal.timeout` (default `30000` ms):

```ts
import { PayuzsHttpClient } from "@payuzs/sdk/core";

const http = new PayuzsHttpClient({
  baseUrl: "https://api.example.uz",
  timeoutMs: 15000,
});
```

- Automatically serializes plain object bodies as JSON with `Content-Type: application/json`, while forwarding `string`, `FormData`, and `URLSearchParams` bodies as-is.
- Throws `PayuzsApiError` on network errors or non-2xx responses.
