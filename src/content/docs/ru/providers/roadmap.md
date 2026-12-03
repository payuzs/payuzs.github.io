---
title: План провайдеров
description: Поддерживаемые и планируемые платёжные шлюзы и Banking-as-a-Service (BaaS) API Узбекистана.
---

`payuzs` расширяется от интеграции Click к другим платёжным шлюзам и Banking-as-a-Service (BaaS) платформам Узбекистана.

## Текущие и планируемые провайдеры

| Провайдер / Направление | Статус | Планируемый функционал |
| --- | --- | --- |
| **Click** (`@payuzs/click`) | Реализован (`0.1.0`) | Ссылки оплаты, разбор return-параметров, Prepare/Complete/Cancel webhook'и, Shop API статус и возврат |
| **Payme** | В планах | Merchant JSON-RPC (`CheckPerformTransaction`, `CreateTransaction`, `PerformTransaction`, `CancelTransaction`), ссылки оплаты |
| **Uzum Bank / Pay** | В планах | Оплата и проверка подписи webhook'ов |
| **Paynet / Uzcard / Humo / BaaS API** | Запросы сообщества открыты | Отслеживаются через [шаблон запроса провайдера](https://github.com/payuzs/.github/blob/main/.github/ISSUE_TEMPLATE/provider_request.yml) |

Хотите предложить интеграцию или помочь с разработкой? Откройте **Provider / BaaS Integration Request** в [`payuzs/payuzs`](https://github.com/payuzs/payuzs/issues/new/choose).
