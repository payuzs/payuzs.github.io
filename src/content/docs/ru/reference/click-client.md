---
title: ClickClient и Merchant API
description: Справочник API ClickClient для ссылок на оплату, разбора return-параметров, Merchant API, инвойсов, токенов карт, фискализации и CLICK Pass.
---

## `new ClickClient(config)`

| Параметр | Тип | Обязательный | Описание |
| --- | --- | --- | --- |
| `serviceId` | `string` | Да | Click Service ID |
| `merchantId` | `string` | Да | Click Merchant ID |
| `secretKey` | `string` | Да | Секретный ключ для подписи `Auth` в Merchant API |
| `merchantUserId` | `string` | Только Merchant API | Нужен для всех методов Merchant API ниже |
| `baseUrl` | `string` | Нет | По умолчанию `https://api.click.uz/v2/merchant` |
| `timeoutMs` | `number` | Нет | Таймаут запроса в мс (по умолчанию `30000`) |

## `generatePaymentUrl(options)`

Формирует веб-ссылку (`https://my.click.uz/services/pay`) или deeplink в приложение (`clickuz://services/pay` при `appLink: true`).

- Поддерживает `amount`, `transactionParam`, `returnUrl`, `appLink`, `merchantUserId`, `cardType` (`"uzcard"` или `"humo"`), `communalParam` и `additionalParams`.
- `amount` всегда сериализуется с двумя знаками (`N.NN`) и должен быть положительным конечным числом.
- Зарезервированные ключи (`service_id`, `merchant_id`, `merchant_user_id`, `amount`, `transaction_param`, `return_url`, `card_type`, `communal_param`) внутри `additionalParams` игнорируются, чтобы нельзя было перезаписать базовые поля.

## `parseReturnParams(input)`

Принимает полный URL, строку запроса или `URLSearchParams` и возвращает `{ paymentId, merchantTransId, rawParams }`.

## `isClickSuccess(response)`

Возвращает `true`, когда `response.error_code === 0`. Каждый метод Merchant API, кроме `getFiscalData` (который возвращает `{ paymentId, qrCodeURL }`), возвращает исходный конверт Click, поэтому проверяйте его явно, а не полагайтесь на успешное завершение промиса.

## Аутентификация Merchant API

Все методы ниже автоматически формируют заголовок `Auth: <merchantUserId>:<sha1(timestamp + secretKey)>:<timestamp>` и выбрасывают `PayuzsError`, если `merchantUserId` не задан.

## Платежи

- **`checkTransaction({ paymentId?, merchantTransId?, paymentDate? })`**
  - С `paymentId`: `GET /payment/status/{serviceId}/{paymentId}`
  - С `merchantTransId`: `GET /payment/status_by_mti/{serviceId}/{merchantTransId}/{date}` (`paymentDate` по умолчанию равен сегодняшней дате UTC `YYYY-MM-DD`)
- **`refundTransaction({ paymentId })`**
  - Выполняет `DELETE /payment/reversal/{serviceId}/{paymentId}`

## Инвойсы

- **`createInvoice({ amount, phoneNumber, merchantTransId })`**
  - `POST /invoice/create`; Click отправляет запрос на оплату на телефон клиента.
  - Возвращает `{ error_code, error_note, invoice_id? }`.
- **`getInvoiceStatus(invoiceId)`**
  - `GET /invoice/status/{serviceId}/{invoiceId}`
  - Возвращает исходные `invoice_status` и `invoice_status_note`; `-99` означает удаление. Click не публикует полную таблицу статусов, поэтому SDK не придумывает enum.

## Токены карт

- **`createCardToken({ cardNumber, expireDate, temporary? })`**
  - `POST /card_token/request`; `expireDate` в формате `MMYY`, `temporary: true` — одноразовый токен.
  - Данные карты передаются только в теле запроса; SDK их не логирует и не хранит.
- **`verifyCardToken({ cardToken, smsCode })`**
  - `POST /card_token/verify`; возвращает маскированный `card_number`.
- **`payWithCardToken({ cardToken, amount, transactionParameter })`**
  - `POST /card_token/payment`; `amount` в UZS.
- **`deleteCardToken(cardToken)`**
  - `DELETE /card_token/{serviceId}/{cardToken}`

## Фискализация (OFD)

- **`submitFiscalItems({ paymentId, items, receivedEcash?, receivedCash?, receivedCard? })`**
  - `POST /payment/ofd_data/submit_items`; суммы в тийинах, `items` не может быть пустым.
  - Поля позиции в PascalCase (`Name`, `SPIC`, `PackageCode`, `Price`, `Amount`, `VAT`, `VATPercent`, `CommissionInfo`, …).
- **`submitFiscalQrCode({ paymentId, qrcode })`**
  - `POST /payment/ofd_data/submit_qrcode`
- **`getFiscalData(paymentId)`**
  - `GET /payment/ofd_data/{serviceId}/{paymentId}`; возвращает `{ paymentId, qrCodeURL }` в camelCase.

## CLICK Pass

- **`clickPassPayment({ otpData, amount, cashboxCode?, transactionId? })`**
  - `POST /click_pass/payment`; `payment_status` `2` означает успешную оплату.
- **`confirmClickPassPayment(paymentId)`**
  - `POST /click_pass/confirm`; неподтверждённые платежи CLICK Pass Click отменяет через 30 секунд.
- **`setClickPassConfirmation(enabled)`**
  - `PUT` / `DELETE /click_pass/confirmation/{serviceId}`. Это настройка всего сервиса, а не отдельного платежа.

## Официальные источники

Проверено по официальной документации Click (`2026-12-05`):

- [Click Checkout (Click Button)](https://docs.click.uz/click-button)
- [Click Shop API (Webhook'и)](https://docs.click.uz/shop-api)
- [Обзор Click Merchant API](https://docs.click.uz/merchant-api)
- [Запросы Click Merchant API](https://docs.click.uz/merchant-api/requests)
