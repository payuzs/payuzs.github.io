---
title: План провайдеров
description: Поддерживаемые и планируемые платёжные шлюзы и Banking-as-a-Service (BaaS) API Узбекистана.
---

`payuzs` расширяется от интеграции Click к другим платёжным шлюзам и Banking-as-a-Service (BaaS) платформам Узбекистана.

## Текущие и планируемые провайдеры

| Провайдер / Направление | Статус | Планируемый функционал |
| --- | --- | --- |
| **Click** (`@payuzs/click`) | Реализован (`0.1.1`) | Ссылки оплаты, разбор return-параметров, Prepare/Complete/Cancel webhook'и, Merchant API статус и возврат (инвойсы, карточные токены, фискализация и CLICK Pass в 0.2.0) |
| **Payme** | В планах | Merchant JSON-RPC (`CheckPerformTransaction`, `CreateTransaction`, `PerformTransaction`, `CancelTransaction`), ссылки оплаты |
| **Uzum Bank / Pay** | В планах | Оплата и проверка подписи webhook'ов |
| **Paynet / Uzcard / Humo / BaaS API** | Запросы сообщества открыты | Отслеживаются через [шаблон запроса провайдера](https://github.com/payuzs/.github/blob/main/.github/ISSUE_TEMPLATE/provider_request.yml) |

Хотите предложить интеграцию или помочь с разработкой? Откройте **Provider / BaaS Integration Request** в [`payuzs/payuzs`](https://github.com/payuzs/payuzs/issues/new/choose).

## Официальная документация провайдеров

Проверено по официальным источникам (`2026-12-03`):

- **Click:** [Документация разработчика Click](https://docs.click.uz/) ([Shop API](https://docs.click.uz/shop-api), [Merchant API](https://docs.click.uz/merchant-api))
- **Payme:** [Документация Payme Business](https://developer.help.paycom.uz/) ([Протокол Merchant API](https://developer.help.paycom.uz/protokol-merchant-api/), [Методы Merchant API](https://developer.help.paycom.uz/metody-merchant-api/), [Инициализация платежей](https://developer.help.paycom.uz/initsializatsiya-platezhey/))
