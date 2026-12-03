---
title: Webhook va imzolar
description: ClickWebhookHandler, verifyClickSignature va ClickErrorCode bo'yicha ma'lumotnoma.
---

## `ClickWebhookHandler`

`handleRequest(request)` tayyor `ClickWebhookPayload` obyektini, JSON yoki `application/x-www-form-urlencoded` satrni, yoxud Web `Request` obyektini qabul qiladi.

```ts
const handler = new ClickWebhookHandler({
  serviceId: "12345",
  merchantId: "67890",
  secretKey: "demo_secret",
  onPrepare: async (ctx) => ({ merchantPrepareId: `prep_${ctx.merchantTransId}` }),
  onComplete: async (ctx) => ({ merchantConfirmId: `conf_${ctx.merchantTransId}` }),
  onCancel: async (ctx) => {
    // action === 1 va Number(payload.error) < 0 bo'lganda chaqiriladi
  },
});
```

### Qayta ishlash tartibi

1. Majburiy maydonlarni (`click_trans_id`, `service_id`, `merchant_trans_id`, `amount`, `action`, `sign_string`) tekshiradi; noto'g'ri bo'lsa `ClickErrorCode.ErrorRequest` (`-8`) qaytaradi.
2. `payload.service_id` sozlangan `serviceId` ga mosligini tekshiradi (mos kelmasa `-1`).
3. `verifyClickSignature(payload, secretKey)` yordamida MD5 imzoni tekshiradi (xatolikda `-1`).
4. Agar `Number(payload.error) < 0` bo'lsa, `Complete` da `onCancel` ni chaqiradi va `ClickErrorCode.TransactionCanceled` (`-9`) qaytaradi.
5. `ClickAction.Prepare` (`0`) yoki `ClickAction.Complete` (`1`) handler'ini ishga tushiradi.

## `verifyClickSignature(payload, secretKey)`

Click MD5 imzo satrini hisoblaydi:

```text
md5(click_trans_id + service_id + secretKey + merchant_trans_id + [action == 1 bo'lsa merchant_prepare_id] + amount + action + sign_time)
```

Son formatlari turlicha kelishi sababli (`"50000"`, `"50000.00"` yoki `50000`) soxta rad etishlarning oldini olish uchun `verifyClickSignature` asl `amount`, `num.toFixed(2)` va `String(num)` ko'rinishlarini tekshiradi.

## `ClickErrorCode`

| Kod | Nomi | Standart `error_note` |
| --- | --- | --- |
| `0` | `Success` | `Success` |
| `-1` | `SignCheckFailed` | `SIGN CHECK FAILED` |
| `-2` | `IncorrectAmount` | `Incorrect parameter amount` |
| `-3` | `ActionNotFound` | `Action not found` |
| `-4` | `AlreadyPaid` | `Already paid` |
| `-5` | `UserNotFound` | `User does not exist` |
| `-6` | `TransactionNotFound` | `Transaction does not exist` |
| `-7` | `ErrorUpdate` | `Failed to update user` |
| `-8` | `ErrorRequest` | `Error in request from click` |
| `-9` | `TransactionCanceled` | `Transaction cancelled` |

## Rasmiy manbalar

`2026-12-03` sanasida Click rasmiy hujjatlari asosida tekshirilgan:

- [Click Shop API umumiy ma'lumot](https://docs.click.uz/uz/shop-api)
- [Click Shop API so'rovlari (Prepare / Complete)](https://docs.click.uz/uz/shop-api/requests)
- [Click Shop API xatolik kodlari](https://docs.click.uz/uz/shop-api/errors)
