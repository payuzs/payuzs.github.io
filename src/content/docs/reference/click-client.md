---
title: ClickClient & Shop API
description: API reference for ClickClient checkout URL generation, return parsing, status checks, and refunds.
---

## `new ClickClient(config)`

| Option | Type | Required | Description |
| --- | --- | --- | --- |
| `serviceId` | `string` | Yes | Click Service ID |
| `merchantId` | `string` | Yes | Click Merchant ID |
| `secretKey` | `string` | Yes | Secret key used for Shop API `Auth` digest |
| `merchantUserId` | `string` | Shop API only | Required when calling `checkTransaction` or `refundTransaction` |
| `baseUrl` | `string` | No | Defaults to `https://api.click.uz/v2/merchant` |
| `timeoutMs` | `number` | No | Request timeout in ms (default `30000`) |

## `generatePaymentUrl(options)`

Builds a web (`https://my.click.uz/services/pay`) or app (`clickuz://services/pay` when `appLink: true`) checkout URL.

- Supports `amount`, `transactionParam`, `returnUrl`, `appLink`, `communalParam`, and `additionalParams`.
- Reserved keys (`service_id`, `merchant_id`, `amount`, `transaction_param`, `return_url`, `communal_param`) in `additionalParams` are ignored so core parameters cannot be overwritten.

## `parseReturnParams(input)`

Accepts a full URL, query string, or `URLSearchParams` and returns `{ paymentId, merchantTransId, rawParams }`.

## Merchant Shop API

Both methods generate the `Auth: <merchantUserId>:<sha1(timestamp + secretKey)>:<timestamp>` header automatically:

- **`checkTransaction({ paymentId?, merchantTransId?, paymentDate? })`**
  - With `paymentId`: `GET /payment/status/{serviceId}/{paymentId}`
  - With `merchantTransId`: `GET /payment/status_by_mti/{serviceId}/{merchantTransId}/{date}` (`paymentDate` defaults to today's UTC `YYYY-MM-DD`)
- **`refundTransaction({ paymentId })`**
  - Calls `DELETE /payment/reversal/{serviceId}/{paymentId}`

## Official References

Verified against official Click documentation on `2026-12-03`:

- [Click Checkout (Click Button)](https://docs.click.uz/en/click-button)
- [Click Merchant API Overview](https://docs.click.uz/en/merchant-api)
- [Click Merchant API Requests](https://docs.click.uz/en/merchant-api/requests)
