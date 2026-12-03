---
title: Webhook и подписи
description: Справочник по ClickWebhookHandler, verifyClickSignature и ClickErrorCode.
---

## `ClickWebhookHandler`

`handleRequest(request)` принимает объект `ClickWebhookPayload`, строку JSON или `application/x-www-form-urlencoded`, либо стандартный Web `Request`.

```ts
const handler = new ClickWebhookHandler({
  serviceId: "12345",
  merchantId: "67890",
  secretKey: "demo_secret",
  onPrepare: async (ctx) => ({ merchantPrepareId: `prep_${ctx.merchantTransId}` }),
  onComplete: async (ctx) => ({ merchantConfirmId: `conf_${ctx.merchantTransId}` }),
  onCancel: async (ctx) => {
    // Вызывается при action === 1 и Number(payload.error) < 0
  },
});
```

### Логика обработки

1. Проверяет обязательные поля (`click_trans_id`, `service_id`, `merchant_trans_id`, `amount`, `action`, `sign_string`) и возвращает `ClickErrorCode.ErrorRequest` (`-8`) при ошибке.
2. Сверяет `payload.service_id` с настроенным `serviceId` (`-1` при несовпадении).
3. Проверяет MD5-подпись через `verifyClickSignature(payload, secretKey)` (`-1` при неверной подписи).
4. Если `Number(payload.error) < 0`, вызывает `onCancel` (на `Complete`) и возвращает `ClickErrorCode.TransactionCanceled` (`-9`).
5. Запускает `onPrepare` (`action = 0`) или `onComplete` (`action = 1`), безопасно перехватывая `ClickError` и исключения.

## `verifyClickSignature(payload, secretKey)`

Вычисляет MD5-подпись Click:

```text
md5(click_trans_id + service_id + secretKey + merchant_trans_id + [merchant_prepare_id при action == 1] + amount + action + sign_time)
```

Чтобы избежать ложных отказов при нормализации чисел шлюзами или парсерами (`"50000"`, `"50000.00"` или `50000`), `verifyClickSignature` проверяет исходную строку `amount`, `num.toFixed(2)` и `String(num)`.

## `ClickErrorCode`

| Код | Имя | Стандартный `error_note` |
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

## Официальные источники

Проверено по официальной документации Click (`2026-12-03`):

- [Обзор Click Shop API](https://docs.click.uz/shop-api)
- [Запросы Click Shop API (Prepare / Complete)](https://docs.click.uz/shop-api/requests)
- [Коды ошибок Click Shop API](https://docs.click.uz/shop-api/errors)
