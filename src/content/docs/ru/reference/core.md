---
title: Core утилиты и ошибки
description: Криптографические утилиты, HTTP-клиент и классы ошибок в @payuzs/core.
---

`@payuzs/core` (также экспортируется как `@payuzs/sdk/core`) содержит общие примитивы, используемые всеми пакетами провайдеров `payuzs`.

## Криптография

- `md5(input: string): string` — Чистая TypeScript-реализация MD5 (hex) для провайдеров вроде Click без зависимостей от Node `crypto`.
- `sha1(input: string): Promise<string>` — SHA-1 hex-дайджест на Web Crypto.
- `sha256(input: string): Promise<string>` — SHA-256 hex-дайджест на Web Crypto.
- `hmacSha256(key: string, data: string): Promise<string>` — HMAC-SHA256 hex-дайджест на Web Crypto.

## Иерархия ошибок

- `PayuzsError` — Базовый класс ошибок, наследующий `Error`.
- `PayuzsApiError` — Ошибка сети или HTTP-запроса с полями `statusCode` и `responseBody`.
- `PayuzsSignatureError` — Ошибка проверки подписи.

## `PayuzsHttpClient`

Лёгкая обёртка над `globalThis.fetch` с `AbortSignal.timeout` (по умолчанию `30000` мс):

```ts
import { PayuzsHttpClient } from "@payuzs/sdk/core";

const http = new PayuzsHttpClient({
  baseUrl: "https://api.example.uz",
  timeoutMs: 15000,
});
```

- Автоматически сериализует обычные объекты в JSON с заголовком `Content-Type: application/json`, передавая `string`, `FormData` и `URLSearchParams` без изменений.
- Выбрасывает `PayuzsApiError` при сетевой ошибке или HTTP-статусе вне 2xx.
