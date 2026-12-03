---
title: ClickClient va Shop API
description: ClickClient to'lov havolasi yaratish, qaytish parametrlarini o'qish, status tekshirish va refund API ma'lumotnomasi.
---

## `new ClickClient(config)`

| Parametr | Turi | Majburiy | Tavsifi |
| --- | --- | --- | --- |
| `serviceId` | `string` | Ha | Click Service ID |
| `merchantId` | `string` | Ha | Click Merchant ID |
| `secretKey` | `string` | Ha | Shop API `Auth` sarlavhasi uchun maxfiy kalit |
| `merchantUserId` | `string` | Faqat Shop API | `checkTransaction` yoki `refundTransaction` uchun kerak |
| `baseUrl` | `string` | Yo'q | Standart qiymat: `https://api.click.uz/v2/merchant` |
| `timeoutMs` | `number` | Yo'q | So'rov taymauti ms'da (standart `30000`) |

## `generatePaymentUrl(options)`

Veb (`https://my.click.uz/services/pay`) yoki mobil ilova (`appLink: true` bo'lganda `clickuz://services/pay`) to'lov havolasini yaratadi.

- `amount`, `transactionParam`, `returnUrl`, `appLink`, `communalParam` va `additionalParams` parametrlarini qo'llab-quvvatlaydi.
- Asosiy parametrlar buzilmasligi uchun `additionalParams` ichidagi band qilingan kalitlar (`service_id`, `merchant_id`, `amount`, `transaction_param`, `return_url`, `communal_param`) e'tiborsiz qoldiriladi.

## `parseReturnParams(input)`

To'liq URL, query satr yoki `URLSearchParams` qabul qiladi va `{ paymentId, merchantTransId, rawParams }` qaytaradi.

## Merchant Shop API

Ikkala metod ham avtomatik ravishda `Auth: <merchantUserId>:<sha1(timestamp + secretKey)>:<timestamp>` sarlavhasini yaratadi:

- **`checkTransaction({ paymentId?, merchantTransId?, paymentDate? })`**
  - `paymentId` bilan: `GET /payment/status/{serviceId}/{paymentId}`
  - `merchantTransId` bilan: `GET /payment/status_by_mti/{serviceId}/{merchantTransId}/{date}` (`paymentDate` standart holatda bugungi UTC `YYYY-MM-DD`)
- **`refundTransaction({ paymentId })`**
  - `DELETE /payment/reversal/{serviceId}/{paymentId}` so'rovini yuboradi

## Rasmiy manbalar

`2026-12-03` sanasida Click rasmiy hujjatlari asosida tekshirilgan:

- [Click Checkout (Click Button)](https://docs.click.uz/uz/click-button)
- [Click Merchant API umumiy ma'lumot](https://docs.click.uz/uz/merchant-api)
- [Click Merchant API so'rovlari](https://docs.click.uz/uz/merchant-api/requests)
