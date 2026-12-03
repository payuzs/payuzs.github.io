---
title: ClickClient и Shop API
description: Справочник API ClickClient для генерации ссылок, разбора return-параметров, проверки статуса и возвратов.
---

## `new ClickClient(config)`

| Параметр | Тип | Обязательный | Описание |
| --- | --- | --- | --- |
| `serviceId` | `string` | Да | Click Service ID |
| `merchantId` | `string` | Да | Click Merchant ID |
| `secretKey` | `string` | Да | Секретный ключ для подписи заголовка `Auth` в Shop API |
| `merchantUserId` | `string` | Только Shop API | Нужен при вызове `checkTransaction` или `refundTransaction` |
| `baseUrl` | `string` | Нет | По умолчанию `https://api.click.uz/v2/merchant` |
| `timeoutMs` | `number` | Нет | Таймаут запроса в мс (по умолчанию `30000`) |

## `generatePaymentUrl(options)`

Формирует веб-ссылку (`https://my.click.uz/services/pay`) или deeplink в приложение (`clickuz://services/pay` при `appLink: true`).

- Поддерживает `amount`, `transactionParam`, `returnUrl`, `appLink`, `communalParam` и `additionalParams`.
- Зарезервированные ключи (`service_id`, `merchant_id`, `amount`, `transaction_param`, `return_url`, `communal_param`) внутри `additionalParams` игнорируются, чтобы нельзя было перезаписать базовые поля.

## `parseReturnParams(input)`

Принимает полный URL, строку запроса или `URLSearchParams` и возвращает `{ paymentId, merchantTransId, rawParams }`.

## Merchant Shop API

Оба метода автоматически формируют заголовок `Auth: <merchantUserId>:<sha1(timestamp + secretKey)>:<timestamp>`:

- **`checkTransaction({ paymentId?, merchantTransId?, paymentDate? })`**
  - С `paymentId`: `GET /payment/status/{serviceId}/{paymentId}`
  - С `merchantTransId`: `GET /payment/status_by_mti/{serviceId}/{merchantTransId}/{date}` (`paymentDate` по умолчанию равен сегодняшней дате UTC `YYYY-MM-DD`)
- **`refundTransaction({ paymentId })`**
  - Выполняет `DELETE /payment/reversal/{serviceId}/{paymentId}`

## Официальные источники

Проверено по официальной документации Click (`2026-12-03`):

- [Click Checkout (Click Button)](https://docs.click.uz/click-button)
- [Обзор Click Merchant API](https://docs.click.uz/merchant-api)
- [Запросы Click Merchant API](https://docs.click.uz/merchant-api/requests)
