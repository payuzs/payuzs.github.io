---
title: Provayderlar rejasi
description: O'zbekiston to'lov tizimlari va Banking-as-a-Service (BaaS) integratsiyalari bo'yicha joriy va rejalashtirilgan qo'llab-quvvatlash.
---

`payuzs` Click integratsiyasidan boshlab O'zbekistonning boshqa to'lov tizimlari va Banking-as-a-Service (BaaS) ekotizimiga kengaymoqda.

## Joriy va rejalashtirilgan provayderlar

| Provayder / Yo'nalish | Holat | Rejalashtirilgan imkoniyatlar |
| --- | --- | --- |
| **Click** (`@payuzs/click`) | Tayyor (`0.1.0`) | To'lov havolalari, qaytish parametrlari, Prepare/Complete/Cancel webhook'lari, Shop API status va refund |
| **Payme** | Rejada | Merchant JSON-RPC (`CheckPerformTransaction`, `CreateTransaction`, `PerformTransaction`, `CancelTransaction`), to'lov havolalari |
| **Uzum Bank / Pay** | Rejada | Checkout va webhook imzosini tekshirish |
| **Paynet / Uzcard / Humo / BaaS API** | Hamjamiyat takliflari ochiq | [Provayder so'rovi shabloni](https://github.com/payuzs/.github/blob/main/.github/ISSUE_TEMPLATE/provider_request.yml) orqali yig'iladi |

Yangi integratsiya taklif qilish yoki yordam berish uchun [`payuzs/payuzs`](https://github.com/payuzs/payuzs/issues/new/choose) da **Provider / BaaS Integration Request** oching.
