---
title: Arxitektura va paketlar
description: payuzs qanday qilib umumiy core funksiyalarni provayder adapterlaridan ajratib turadi.
---

`payuzs` tashqi runtime bog'liqliklarsiz modulli monorepo sifatida tashkil etilgan. Barcha kriptografiya va HTTP so'rovlar standart Web API'lar (`crypto.subtle` / `AbortSignal.timeout` bilan `fetch`) hamda eski provayder imzolari uchun sof TypeScript MD5 yordamchisiga tayanadi.

## Paketlar

| Paket | Subpath export | Vazifasi |
| --- | --- | --- |
| `@payuzs/sdk` | `@payuzs/sdk` | Barcha provayderlar va core yordamchilarini birlashtiruvchi asosiy paket |
| `@payuzs/click` | `@payuzs/sdk/click` | Click to'lov havolalari, qaytish parametrlarini o'qish, Merchant Shop API va webhook'lar |
| `@payuzs/core` | `@payuzs/sdk/core` | Umumiy xato klasslari, `PayuzsHttpClient`, kriptografiya (`md5`, `sha1`, `sha256`, `hmacSha256`) va interfeyslar |

## Dizayn tamoyillari

1. **Tashqi bog'liqliklarsiz:** Supply-chain xavfini kamaytiradi va Node.js, Bun, Deno hamda edge muhitlarda ishlaydi.
2. **Tree-shakeable ikkilik build:** `"sideEffects": false`, ESM (`.mjs`) va CJS (`.cjs`) chiqishlari hamda `.d.mts` / `.d.cts` tiplar bilan yig'iladi.
3. **Aniq ajratish:** Umumiy HTTP/kripto/xato bazasi `@payuzs/core` da saqlanadi; har bir provayder alohida paketda yuritiladi.
4. **Faqat soxta misollar:** Hujjatlar va testlarda hech qachon haqiqiy merchant kalitlari yoki tokenlar ishlatilmaydi.
