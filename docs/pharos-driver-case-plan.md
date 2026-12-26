# Pharos Driver — сценарий кейса для портфолио

**Статус:** редакционный сценарий. Изображения ниже — только заглушки; текущую страницу `/work/pharos.html` пока не менять.

## Факты и границы публичного рассказа

- Работа выполнялась для реального клиента. Его прежняя компания закрыта; название клиента в кейсе не раскрываем.
- Переданы дизайн мобильного продукта и работающий интерактивный прототип. Это **клиентский MVP-прототип**, а не подтверждённый запуск сервиса.
- Концепт клиент использует в другом проекте, но без дополнительных фактов не описываем где, как и с каким результатом.
- В прототипе нет настоящих денег, банковской интеграции или подтверждённых метрик влияния на перевозчиков. Сроки, комиссии и налоговые правила — допущения прототипа.
- Публичное название продукта можно оставить **Pharos Driver**: оно уже есть в открытом [репозитории](https://github.com/designantonyui-source/pharos-driver-prototype). Компания клиента остаётся неназванной.

## Позиционирование

**Заголовок:** `Pharos Driver — Designing a Client MVP for Freight Operations`

**Короткое обещание:** `An interactive driver app prototype connecting load discovery, trip execution, delivery proof, earnings and payout in one coherent journey.`

**Роль:** `Product design · Interaction design · Design system · Interactive prototyping`

**Главная идея:** водитель не переключается между «поиском груза», «работой» и «деньгами» как между разными продуктами. Один рейс должен оставаться понятным от выбора заказа до документов и результата выплаты.

**Читатель кейса:** hiring manager или product/design lead. За 6–8 минут он должен увидеть не количество экранов, а вашу способность строить связанные состояния, учитывать исключения и расставлять приоритеты MVP.

## Сценарий страницы

### 00. Hero — весь продукт одним взглядом

**Текст для страницы:**

> I designed a working mobile MVP prototype for a freight client. It follows the driver's complete job: find a relevant load, secure it, complete the trip, prove delivery and understand when the money can actually be withdrawn.

**Изображение 01 — заглушка:** композиция из трёх реальных состояний: карта грузов → активный рейс → баланс. Без декоративного грузовика и без выдуманного дашборда. Подпись: `One connected driver journey, from offer to payout.`

### 01. The brief — что должен был доказать MVP

**Текст для страницы:**

> A freight driver makes time-sensitive decisions with incomplete information. The MVP had to make the next action clear at every stage and preserve the context of the load as its status changed. I designed the driver-side experience and built a clickable prototype that lets the whole journey be explored, including the states where approval, delivery or payment takes time.

Пять проверочных вопросов MVP: **какой груз подходит; что произойдёт после отклика; что делать в рейсе; где заработанные деньги; что делать, если выплата задержана или отклонена?** Это редакционная формулировка задач, не цитата из клиентского брифа.

**Изображение 02 — заглушка:** компактная авторская схема состояний `Discover → Apply → Operate → Prove → Get paid`, рядом 1–2 миниатюры интерфейса. Схема объясняет архитектуру кейса, не притворяется исследовательским артефактом клиента.

### 02. Find and commit — релевантный груз и понятные условия

**Текст для страницы:**

> The feed combines a map and a list. Direction and filters use the same matching rules as the visible results, so a count on “Show 4 loads” leads to four loads. When a route has no match, the screen offers a way back instead of a dead end.
>
> Before applying, the driver can see the rate, distance, pickup window, cargo requirements and payment terms. The quick-apply sheet repeats the terms that matter, then makes the wait for dispatcher and customer approval explicit.

**Решение, которое показать:** совпадение счётчиков с результатами; обещание оплаты видно **до** отклика; отклик не выдаётся за подтверждённый рейс.

**Изображение 03 — заглушка:** List ↔ Map на одном направлении; выделить один и тот же груз.

**Изображение 04 — заглушка:** Direction / Filters: состояние выбора и результат с корректным числом грузов; при возможности добавить пустое состояние с действием восстановления.

**Изображение 05 — заглушка:** детали NordCargo Lille → Brussels, €435 + Quick apply. Подпись: `Rate and payment terms before commitment.`

**Изображение 06 — заглушка:** Application status: sent → under review → confirmed; один экран с шагами и ожидаемым следующим событием.

### 03. Operate the trip — статус, маршрут и связь в контексте

**Текст для страницы:**

> Once the load is confirmed, the same record becomes the active trip. The trip screen brings together progress, cargo, route stops, contacts and the next action. A driver can report a delay or message the dispatcher without losing the load context.
>
> The primary action changes with the trip: navigate to pickup, confirm arrival, complete delivery, submit proof. It does not keep offering a step that has already been completed.

**Решение, которое показать:** непрерывность данных между карточкой груза, рейсом и чатом; действие зависит от состояния, а не от статической кнопки.

**Изображение 07 — заглушка:** Trip progress + summary одного рейса. Подпись: `Status and next action stay together.`

**Изображение 08 — заглушка:** маршрут с двумя остановками, адресами и контактами + Report a delay, если визуально убедительно.

**Изображение 09 — заглушка:** Dispatcher chat с контекстом Lille → Brussels; рядом системное сообщение о задержке или подтверждении, если состояние доступно в прототипе.

### 04. Prove delivery — мост от работы к заработку

**Текст для страницы:**

> Delivery alone does not make the €435 withdrawable. The driver submits proof of delivery; the customer accepts it; the trip then explains that payment is still pending. I placed this explanation on the trip itself, before the driver reaches Balance.

**Решение, которое показать:** POD и оплата клиента — разные события; после принятия POD приложение не предлагает повторно загрузить документ.

**Изображение 10 — заглушка:** POD submitted → accepted + блок Earnings `Awaiting customer payment`; одно сопоставление «что завершено / чего ещё ждём».

### 05. Make money legible — заработано, доступно, выплачено

**Текст для страницы:**

> Balance separates money earned from money available to withdraw. For the same NordCargo trip, €435 appears as pending while the customer has not paid, then moves to available after payment. The trip, activity and invoice refer to the same underlying job instead of becoming three disconnected records.

**Решение, которое показать:** один источник финансового состояния; в интерфейсе понятна причина ожидания; документы связаны с конкретным рейсом.

**Изображение 11 — заглушка:** Balance before / after для одного NordCargo рейса, крупный главный визуальный блок страницы.

**Изображение 12 — заглушка:** activity / invoice detail с указанием того же trip ID или маршрута. Если текущие демо-данные не дают согласованного NordCargo счёта, использовать отдельный пример и явно подписать его как другой рейс.

### 06. Cash out with control — выбор способа, полная сумма и подтверждение

**Текст для страницы:**

> I made the business bank account the primary payout method for the EU carrier workflow. The prototype also explores a paid faster card option. Before confirmation, the driver sees the destination, amount received, fee, total debit, remaining balance and expected arrival. The fee and timing shown here are prototype assumptions, not approved commercial terms.

**Решение, которое показать:** порядок способов выплат соответствует B2B-контексту; `amount + fee` не может превысить доступный баланс; итог виден до подтверждения.

**Изображение 13 — заглушка:** SEPA и card как две альтернативы с явной стоимостью/скоростью; не показывать ввод полного номера карты крупным планом без причины.

**Изображение 14 — заглушка:** Cash out form → confirm sheet с выделенным `Total debit`, остатком и счётом назначения.

### 07. Design for failure — у выплаты есть история после кнопки Confirm

**Текст для страницы:**

> A transfer can be processing, delayed, paid, failed or returned. The prototype gives each withdrawal a persistent detail screen. If a transfer fails, the amount returns to the available balance and a retry becomes a new operation, leaving the original attempt in history.

**Решение, которое показать:** статус не исчезает вместе с toast; возврат отражается и в истории, и в балансе; повторное действие не стирает старую операцию.

**Изображение 15 — заглушка:** withdrawal processing → failed → funds returned, желательно с одной и той же суммой и идентификатором операции. Если демо не позволяет получить согласованные кадры, оставить схему статусов до исправления демо-данных.

### 08. System and outcome — что было передано клиенту

**Текст для страницы:**

> I delivered the product design and a working interactive prototype. Shared components, design tokens and explicit loading, empty, error and content states keep the many screens consistent. The prototype makes the full driver journey reviewable and exposes the product decisions still needed before a real launch: payment provider, verification, payout policy and accounting rules.

**Изображение 16 — заглушка:** одна компактная полоса из компонентов/состояний (например, offer card, progress, status, input error), а не ещё одна галерея экранов. Подпись: `A consistent interaction system across the journey.`

**Финал / CTA:** `Explore the interactive prototype` и `View the public project`. Рядом короткая пометка: `MVP prototype · no live payments or production rollout claimed.`

## Редакторские правила для реализации

1. **Иерархия:** главный визуальный вес у пути `Find → Trip → Balance → Payout`; документы и дизайн-система завершают историю. Изображения сгруппированы в 16 смысловых блоков, не в сетку одинаковых телефонов.
2. **Подписи:** под каждым блоком одно решение или компромисс, а не пересказ того, что написано на экране.
3. **Согласованность:** NordCargo Lille → Brussels €435 остаётся каноническим примером. Скрин другого рейса подписывается отдельно.
4. **Факты:** не писать `launched`, `used by drivers`, `increased conversion`, `reduced support`, `real-time bank transfer`, пока нет подтверждения. Исследование паттернов можно описать как desk research автора, без выдуманных интервью.
5. **Следующий шаг:** после утверждения сценария подобрать и снять кадры из живого прототипа, затем обновить `/work/pharos.html`. Текущая страница остаётся без изменений на этом этапе.
