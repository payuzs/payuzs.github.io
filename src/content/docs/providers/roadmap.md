---
title: Provider Roadmap
description: Supported and planned Uzbekistan payment gateways and Banking-as-a-Service (BaaS) integrations.
---

`payuzs` is expanding from Click into Uzbekistan's broader payment gateway and Banking-as-a-Service (BaaS) ecosystem.

## Current & Planned Providers

| Provider / Area | Status | Planned Scope |
| --- | --- | --- |
| **Click** (`@payuzs/click`) | Implemented (`0.1.1`) | Checkout URLs, return param parsing, Prepare/Complete/Cancel webhooks, Merchant API status & refund (invoice, card tokens, fiscalization and CLICK Pass in 0.2.0) |
| **Payme** | Planned | Merchant JSON-RPC (`CheckPerformTransaction`, `CreateTransaction`, `PerformTransaction`, `CancelTransaction`), checkout links |
| **Uzum Bank / Pay** | Planned | Checkout & webhook verification |
| **Paynet / Uzcard / Humo / BaaS APIs** | Community requests open | Tracked via [Provider Request issues](https://github.com/payuzs/.github/blob/main/.github/ISSUE_TEMPLATE/provider_request.yml) |

Want to request or help build an integration? Open a **Provider / BaaS Integration Request** in [`payuzs/payuzs`](https://github.com/payuzs/payuzs/issues/new/choose).

## Official Provider References

Verified against official upstream documentation on `2026-12-03`:

- **Click:** [Click Developer Documentation](https://docs.click.uz/en/) ([Shop API](https://docs.click.uz/en/shop-api), [Merchant API](https://docs.click.uz/en/merchant-api))
- **Payme:** [Payme Business Developer Docs](https://developer.help.paycom.uz/) ([Merchant API Protocol](https://developer.help.paycom.uz/protokol-merchant-api/), [Merchant API Methods](https://developer.help.paycom.uz/metody-merchant-api/), [Payment Initialization](https://developer.help.paycom.uz/initsializatsiya-platezhey/))
