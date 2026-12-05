---
title: Provayderlar rejasi
description: O'zbekiston to'lov tizimlari va Banking-as-a-Service (BaaS) integratsiyalari bo'yicha joriy va rejalashtirilgan qo'llab-quvvatlash.
---

`payuzs` Click integratsiyasidan boshlab O'zbekistonning boshqa to'lov tizimlari va Banking-as-a-Service (BaaS) ekotizimiga kengaymoqda.

## Joriy va rejalashtirilgan provayderlar

| Provayder / Yo'nalish | Holat | Rejalashtirilgan imkoniyatlar |
| --- | --- | --- |
| **Click** (`@payuzs/click`) | Tayyor (`0.1.1`) | To'lov havolalari, qaytish parametrlari, Prepare/Complete/Cancel webhook'lari, Merchant API status va refund (invoice, karta tokenlari, fiskalizatsiya va CLICK Pass 0.2.0 da) |
| **Payme** | Rejada | Merchant JSON-RPC (`CheckPerformTransaction`, `CreateTransaction`, `PerformTransaction`, `CancelTransaction`), to'lov havolalari |
| **Uzum Bank / Pay** | Rejada | Checkout va webhook imzosini tekshirish |
| **Paynet / Uzcard / Humo / BaaS API** | Hamjamiyat takliflari ochiq | [Provayder so'rovi shabloni](https://github.com/payuzs/.github/blob/main/.github/ISSUE_TEMPLATE/provider_request.yml) orqali yig'iladi |

Yangi integratsiya taklif qilish yoki yordam berish uchun [`payuzs/payuzs`](https://github.com/payuzs/payuzs/issues/new/choose) da **Provider / BaaS Integration Request** oching.

## Rasmiy provayder manbalari

`2026-12-03` sanasida rasmiy manbalar asosida tekshirilgan:

- **Click:** [Click dasturchilar hujjatlari](https://docs.click.uz/uz/) ([Shop API](https://docs.click.uz/uz/shop-api), [Merchant API](https://docs.click.uz/uz/merchant-api))
- **Payme:** [Payme Business dasturchilar hujjatlari](https://developer.help.paycom.uz/) ([Merchant API protokoli](https://developer.help.paycom.uz/protokol-merchant-api/), [Merchant API metodlari](https://developer.help.paycom.uz/metody-merchant-api/), [To'lovlarni ishga tushirish](https://developer.help.paycom.uz/initsializatsiya-platezhey/))
