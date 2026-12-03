---
title: Core yordamchilar va xatolar
description: "@payuzs/core ichidagi kriptografiya yordamchilari, HTTP mijoz va xato klasslari."
---

`@payuzs/core` (`@payuzs/sdk/core` orqali ham eksport qilinadi) barcha `payuzs` provayder paketlari foydalanadigan umumiy primitivlarni taqdim etadi.

## Kriptografiya yordamchilari

- `md5(input: string): string` — Node `crypto` bog'liqligisiz Click kabi provayderlar uchun sof TypeScript MD5 (hex).
- `sha1(input: string): Promise<string>` — Web Crypto SHA-1 hex digest.
- `sha256(input: string): Promise<string>` — Web Crypto SHA-256 hex digest.
- `hmacSha256(key: string, data: string): Promise<string>` — Web Crypto HMAC-SHA256 hex digest.

## Xato ierarxiyasi

- `PayuzsError` — `Error` dan meros oluvchi asosiy xato klassi.
- `PayuzsApiError` — `statusCode` va `responseBody` maydonlariga ega HTTP/tarmoq xatosi.
- `PayuzsSignatureError` — Imzo tekshirish xatosi.

## `PayuzsHttpClient`

`AbortSignal.timeout` (standart `30000` ms) bilan `globalThis.fetch` ustidagi yengil qobiq:

```ts
import { PayuzsHttpClient } from "@payuzs/sdk/core";

const http = new PayuzsHttpClient({
  baseUrl: "https://api.example.uz",
  timeoutMs: 15000,
});
```

- Oddiy obyektlarni avtomatik `Content-Type: application/json` bilan seriyalaydi; `string`, `FormData` va `URLSearchParams` ni o'z holicha uzatadi.
- Tarmoq xatolari yoki 2xx bo'lmagan javoblarda `PayuzsApiError` tashlaydi.
