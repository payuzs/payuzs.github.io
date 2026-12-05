---
title: ClickClient & Merchant API
description: API reference for ClickClient checkout URLs, return parsing, Merchant API payments, invoices, card tokens, fiscalization, and CLICK Pass.
---

## `new ClickClient(config)`

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `serviceId` | `string` | Yes | Click Service ID |
| `merchantId` | `string` | Yes | Click Merchant ID |
| `secretKey` | `string` | Yes | Secret key used for the Merchant API `Auth` digest |
| `merchantUserId` | `string` | Merchant API only | Required for every Merchant API method below |
| `baseUrl` | `string` | No | Defaults to `https://api.click.uz/v2/merchant` |
| `timeoutMs` | `number` | No | Request timeout in ms (default `30000`) |

## `generatePaymentUrl(options)`

Builds a web (`https://my.click.uz/services/pay`) or app (`clickuz://services/pay` when `appLink: true`) checkout URL.

- Supports `amount`, `transactionParam`, `returnUrl`, `appLink`, `merchantUserId`, `cardType` (`"uzcard"` or `"humo"`), `communalParam`, and `additionalParams`.
- `amount` is always serialised with two decimals (`N.NN`) and must be a positive finite number.
- Reserved keys (`service_id`, `merchant_id`, `merchant_user_id`, `amount`, `transaction_param`, `return_url`, `card_type`, `communal_param`) in `additionalParams` are ignored so core parameters cannot be overwritten.

## `parseReturnParams(input)`

Accepts a full URL, query string, or `URLSearchParams` and returns `{ paymentId, merchantTransId, rawParams }`.

## `isClickSuccess(response)`

Returns `true` when `response.error_code === 0`. Every Merchant API method except `getFiscalData` (which returns `{ paymentId, qrCodeURL }`) resolves with Click's raw envelope, so check this instead of relying on the promise resolving.

## Merchant API authentication

All methods below generate the `Auth: <merchantUserId>:<sha1(timestamp + secretKey)>:<timestamp>` header automatically and throw `PayuzsError` when `merchantUserId` is missing.

## Payments

- **`checkTransaction({ paymentId?, merchantTransId?, paymentDate? })`**
  - With `paymentId`: `GET /payment/status/{serviceId}/{paymentId}`
  - With `merchantTransId`: `GET /payment/status_by_mti/{serviceId}/{merchantTransId}/{date}` (`paymentDate` defaults to today's UTC `YYYY-MM-DD`)
- **`refundTransaction({ paymentId })`**
  - Calls `DELETE /payment/reversal/{serviceId}/{paymentId}`

## Invoices

- **`createInvoice({ amount, phoneNumber, merchantTransId })`**
  - `POST /invoice/create`; Click sends the payment request to the customer's phone.
  - Returns `{ error_code, error_note, invoice_id? }`.
- **`getInvoiceStatus(invoiceId)`**
  - `GET /invoice/status/{serviceId}/{invoiceId}`
  - Returns raw `invoice_status` and `invoice_status_note`; `-99` means deleted. Click does not publish the full status table, so the SDK does not invent an enum.

## Card tokens

- **`createCardToken({ cardNumber, expireDate, temporary? })`**
  - `POST /card_token/request`; `expireDate` is `MMYY`, `temporary: true` requests a single-use token.
  - Card data is sent only in the request body and is never logged or stored by the SDK.
- **`verifyCardToken({ cardToken, smsCode })`**
  - `POST /card_token/verify`; returns a masked `card_number`.
- **`payWithCardToken({ cardToken, amount, transactionParameter })`**
  - `POST /card_token/payment`; `amount` is in UZS.
- **`deleteCardToken(cardToken)`**
  - `DELETE /card_token/{serviceId}/{cardToken}`

## Fiscalization (OFD)

- **`submitFiscalItems({ paymentId, items, receivedEcash?, receivedCash?, receivedCard? })`**
  - `POST /payment/ofd_data/submit_items`; amounts are in tiyin and `items` must not be empty.
  - Item fields are PascalCase (`Name`, `SPIC`, `PackageCode`, `Price`, `Amount`, `VAT`, `VATPercent`, `CommissionInfo`, …).
- **`submitFiscalQrCode({ paymentId, qrcode })`**
  - `POST /payment/ofd_data/submit_qrcode`
- **`getFiscalData(paymentId)`**
  - `GET /payment/ofd_data/{serviceId}/{paymentId}`; returns `{ paymentId, qrCodeURL }` in camelCase.

## CLICK Pass

- **`clickPassPayment({ otpData, amount, cashboxCode?, transactionId? })`**
  - `POST /click_pass/payment`; `payment_status` `2` means paid.
- **`confirmClickPassPayment(paymentId)`**
  - `POST /click_pass/confirm`; unconfirmed CLICK Pass payments are cancelled by Click after 30 seconds.
- **`setClickPassConfirmation(enabled)`**
  - `PUT` / `DELETE /click_pass/confirmation/{serviceId}`. This is a service-wide setting, not a per-payment flag.

## Official References

Verified against official Click documentation on `2026-12-05`:

- [Click Checkout (Click Button)](https://docs.click.uz/en/click-button)
- [Click Shop API (Webhooks)](https://docs.click.uz/en/shop-api)
- [Click Merchant API Overview](https://docs.click.uz/en/merchant-api)
- [Click Merchant API Requests](https://docs.click.uz/en/merchant-api/requests)
