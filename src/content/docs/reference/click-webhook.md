---
title: Webhooks & Signatures
description: Reference for ClickWebhookHandler, verifyClickSignature, and ClickErrorCode.
---

## `ClickWebhookHandler`

`handleRequest(request)` accepts a parsed `ClickWebhookPayload` object, a raw JSON or `application/x-www-form-urlencoded` string, or a Web `Request` instance.

```ts
const handler = new ClickWebhookHandler({
  serviceId: "12345",
  merchantId: "67890",
  secretKey: "demo_secret",
  onPrepare: async (ctx) => ({ merchantPrepareId: `prep_${ctx.merchantTransId}` }),
  onComplete: async (ctx) => ({ merchantConfirmId: `conf_${ctx.merchantTransId}` }),
  onCancel: async (ctx) => {
    // Invoked when action === 1 and Number(payload.error) < 0
  },
});
```

### Processing Rules

1. Validates required fields (`click_trans_id`, `service_id`, `merchant_trans_id`, `amount`, `action`, `sign_string`), returning `ClickErrorCode.ErrorRequest` (`-8`) if malformed.
2. Checks `payload.service_id` matches the configured `serviceId` (`-1` on mismatch).
3. Verifies MD5 signature via `verifyClickSignature(payload, secretKey)` (`-1` on failure).
4. If `Number(payload.error) < 0`, triggers `onCancel` (on `Complete`) and returns `ClickErrorCode.TransactionCanceled` (`-9`).
5. Dispatches `ClickAction.Prepare` (`0`) or `ClickAction.Complete` (`1`), catching `ClickError` or unexpected errors cleanly.

## `verifyClickSignature(payload, secretKey)`

Computes the Click MD5 signature string:

```text
md5(click_trans_id + service_id + secretKey + merchant_trans_id + [merchant_prepare_id if action == 1] + amount + action + sign_time)
```

To prevent false rejections when gateways or parsers normalize numbers (e.g. `"50000"` vs `"50000.00"` vs `50000`), `verifyClickSignature` checks the raw `amount` string, `num.toFixed(2)`, and `String(num)`.

## `ClickErrorCode`

| Code | Name | Default `error_note` |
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

## Official References

Verified against official Click documentation on `2026-12-03`:

- [Click Shop API Overview](https://docs.click.uz/en/shop-api)
- [Click Shop API Requests (Prepare / Complete)](https://docs.click.uz/en/shop-api/requests)
- [Click Shop API Error Codes](https://docs.click.uz/en/shop-api/errors)
