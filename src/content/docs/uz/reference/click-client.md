---
title: ClickClient va Merchant API
description: ClickClient to'lov havolalari, qaytish parametrlari, Merchant API, invoicelar, karta tokenlari, fiskalizatsiya va CLICK Pass bo'yicha API ma'lumotnomasi.
---

## `new ClickClient(config)`

| Parametr | Turi | Majburiy | Tavsifi |
| --- | --- | --- | --- |
| `serviceId` | `string` | Ha | Click Service ID |
| `merchantId` | `string` | Ha | Click Merchant ID |
| `secretKey` | `string` | Ha | Merchant API `Auth` imzosi uchun maxfiy kalit |
| `merchantUserId` | `string` | Faqat Merchant API | Quyidagi barcha Merchant API metodlari uchun kerak |
| `baseUrl` | `string` | Yo'q | Standart qiymat: `https://api.click.uz/v2/merchant` |
| `timeoutMs` | `number` | Yo'q | So'rov taymauti ms'da (standart `30000`) |

## `generatePaymentUrl(options)`

Veb (`https://my.click.uz/services/pay`) yoki mobil ilova (`appLink: true` bo'lganda `clickuz://services/pay`) to'lov havolasini yaratadi.

- `amount`, `transactionParam`, `returnUrl`, `appLink`, `merchantUserId`, `cardType` (`"uzcard"` yoki `"humo"`), `communalParam` va `additionalParams` parametrlarini qo'llab-quvvatlaydi.
- `amount` har doim ikki xona bilan (`N.NN`) yoziladi va musbat chekli son bo'lishi kerak.
- Asosiy parametrlar buzilmasligi uchun `additionalParams` ichidagi band qilingan kalitlar (`service_id`, `merchant_id`, `merchant_user_id`, `amount`, `transaction_param`, `return_url`, `card_type`, `communal_param`) e'tiborsiz qoldiriladi.

## `parseReturnParams(input)`

To'liq URL, query satr yoki `URLSearchParams` qabul qiladi va `{ paymentId, merchantTransId, rawParams }` qaytaradi.

## `isClickSuccess(response)`

`response.error_code === 0` bo'lganda `true` qaytaradi. `{ paymentId, qrCodeURL }` qaytaradigan `getFiscalData` dan tashqari har bir Merchant API metodi Click'ning asl konvertini qaytaradi, shuning uchun promis bajarilishiga ishonish o'rniga buni tekshiring.

## Merchant API autentifikatsiyasi

Quyidagi barcha metodlar `Auth: <merchantUserId>:<sha1(timestamp + secretKey)>:<timestamp>` sarlavhasini avtomatik yaratadi va `merchantUserId` berilmagan bo'lsa `PayuzsError` tashlaydi.

## To'lovlar

- **`checkTransaction({ paymentId?, merchantTransId?, paymentDate? })`**
  - `paymentId` bilan: `GET /payment/status/{serviceId}/{paymentId}`
  - `merchantTransId` bilan: `GET /payment/status_by_mti/{serviceId}/{merchantTransId}/{date}` (`paymentDate` standart holatda bugungi UTC `YYYY-MM-DD`)
- **`refundTransaction({ paymentId })`**
  - `DELETE /payment/reversal/{serviceId}/{paymentId}` so'rovini yuboradi

## Invoicelar

- **`createInvoice({ amount, phoneNumber, merchantTransId })`**
  - `POST /invoice/create`; Click to'lov so'rovini mijoz telefoniga yuboradi.
  - `{ error_code, error_note, invoice_id? }` qaytaradi.
- **`getInvoiceStatus(invoiceId)`**
  - `GET /invoice/status/{serviceId}/{invoiceId}`
  - Asl `invoice_status` va `invoice_status_note` qiymatlarini qaytaradi; `-99` o'chirilganini bildiradi. Click to'liq status jadvalini e'lon qilmaydi, shuning uchun SDK enum o'ylab topmaydi.

## Karta tokenlari

- **`createCardToken({ cardNumber, expireDate, temporary? })`**
  - `POST /card_token/request`; `expireDate` `MMYY` formatida, `temporary: true` bir martalik token so'raydi.
  - Karta ma'lumotlari faqat so'rov tanasida yuboriladi; SDK ularni log qilmaydi va saqlamaydi.
- **`verifyCardToken({ cardToken, smsCode })`**
  - `POST /card_token/verify`; maskalangan `card_number` qaytaradi.
- **`payWithCardToken({ cardToken, amount, transactionParameter })`**
  - `POST /card_token/payment`; `amount` UZS'da.
- **`deleteCardToken(cardToken)`**
  - `DELETE /card_token/{serviceId}/{cardToken}`

## Fiskalizatsiya (OFD)

- **`submitFiscalItems({ paymentId, items, receivedEcash?, receivedCash?, receivedCard? })`**
  - `POST /payment/ofd_data/submit_items`; summalar tiyinda va `items` bo'sh bo'lmasligi kerak.
  - Pozitsiya maydonlari PascalCase'da (`Name`, `SPIC`, `PackageCode`, `Price`, `Amount`, `VAT`, `VATPercent`, `CommissionInfo`, …).
- **`submitFiscalQrCode({ paymentId, qrcode })`**
  - `POST /payment/ofd_data/submit_qrcode`
- **`getFiscalData(paymentId)`**
  - `GET /payment/ofd_data/{serviceId}/{paymentId}`; `{ paymentId, qrCodeURL }` camelCase'da qaytaradi.

## CLICK Pass

- **`clickPassPayment({ otpData, amount, cashboxCode?, transactionId? })`**
  - `POST /click_pass/payment`; `payment_status` `2` to'langanini bildiradi.
- **`confirmClickPassPayment(paymentId)`**
  - `POST /click_pass/confirm`; tasdiqlanmagan CLICK Pass to'lovlarini Click 30 soniyadan keyin bekor qiladi.
- **`setClickPassConfirmation(enabled)`**
  - `PUT` / `DELETE /click_pass/confirmation/{serviceId}`. Bu alohida to'lov emas, butun servis uchun sozlama.

## Rasmiy manbalar

`2026-12-05` sanasida Click rasmiy hujjatlari asosida tekshirilgan:

- [Click Checkout (Click Button)](https://docs.click.uz/uz/click-button)
- [Click Shop API (Webhook'lar)](https://docs.click.uz/uz/shop-api)
- [Click Merchant API umumiy ma'lumot](https://docs.click.uz/uz/merchant-api)
- [Click Merchant API so'rovlari](https://docs.click.uz/uz/merchant-api/requests)
