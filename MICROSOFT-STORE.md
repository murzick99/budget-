# R Budget 2.5.0 — підготовка до Microsoft Store

Це файли для публікації вебзастосунку та тексти для картки магазину, **не готовий пакет MSIX**. Пакет створюється після резервування назви за даними саме твого акаунта Microsoft.

## 1. Оновлення GitHub

Зроби резервну копію JSON у застосунку. Не завантажуй її в репозиторій.

Розпакуй ZIP у порожню папку. Завантаж усі файли в корінь репозиторію, замінивши однойменні. Особливо перевір, що ці файли мають правильні назви (без цифр, пробілів чи .txt наприкінці):

- app.js
- index.html
- style.css
- sw.js
- theme.js
- welcome.js
- manifest.webmanifest
- update-rc3.html
- update-rc3.js
- privacy.html
- icon-180.png
- icon-192.png
- icon-512.png

Після публікації відкрий https://murzick99.github.io/budget-/update-rc3.html та активуй 2.5.0. Перевір у налаштуваннях версію 2.5.0 та схему 8. Не очищай сховище браузера. Перевір збереження операції, експорт JSON і роботу офлайн.

## 2. Реєстрація та назва

1. Відкрий https://storedeveloper.microsoft.com/ — почни саме звідси для безкоштовної реєстрації.
2. Обери Individual (якщо публікуєш від себе, а не від компанії); увійди в особистий обліковий запис Microsoft і пройди перевірку особи.
3. У Microsoft Partner Center (https://partner.microsoft.com/dashboard) обери Apps and games → New product → MSIX or PWA app.
4. Запропонована назва: R Budget. Перевір її доступність; назва не зарезервована нами. 
5. У Product management → Product Identity знайди Package ID, Publisher ID та Publisher display name. Це ідентифікатори магазину, не пароль. Не повідомляй пароль, коди входу або фото документів.

## 3. Пакування Windows

Відкрий https://www.pwabuilder.com/ та введи https://murzick99.github.io/budget-/ .
Перевір результат аналізу, особливо Manifest, Service Worker і Security. Не замінюй робочий service worker автоматично згенерованим без перевірки, щоб зберегти існуючу роботу офлайн та оновлення.
Після успішної перевірки обери Package for Stores → Windows → Generate Package. Заповни Product Identity із Partner Center та скачай ZIP пакування. Залежно від доступних варіантів інструмент надає пакети MSIX/APPX. Завантаж у Partner Center файли, визначені інструкцією PWABuilder для твого пакета.

## 4. Параметри картки

- Ціна: Free / безкоштовно.
- Категорія: Finance (або найближча доступна категорія для обліку особистих фінансів).
- Мови застосунку: українська, англійська, польська.
- Website: https://murzick99.github.io/budget-/
- Privacy policy: https://murzick99.github.io/budget-/privacy.html
- Support: https://murzick99.github.io/budget-/privacy.html#support-en
- Реклама: немає. Платні функції: немає. Обов'язкова реєстрація: немає.
- Відповідай на анкету вікового рейтингу та даних за реальними функціями. Застосунок обробляє локальні фінансові записи та робить мережеві запити курсів валют. Не приховуй це. Остаточне рішення щодо відповідей і власних контактів — за видавцем.
- Перевір текст політики приватності, актуальність каналу підтримки та контактні дані видавця до подачі. GitHub Issues — публічний канал; за потреби додай окрему приватну адресу підтримки, яку сам контролюєш. Політика описує реалізацію, але не є юридичним висновком.

## 5. Опис для магазину

### Українська

**Короткий:** Веди особистий бюджет у п'яти валютах. Рахунки, цілі, платежі й аналітика — безкоштовно.

**Повний:**

R Budget допомагає впорядкувати особисті фінанси, незалежно від того, у якій валюті ти отримуєш дохід або витрачаєш гроші. Створюй окремі рахунки, записуй операції та перекази, переглядай баланс, графіки й відсоткову структуру доходів і витрат.

Плануй бюджет за категоріями, встановлюй цілі накопичення та відстежуй регулярні платежі. Підтримуються UAH, USD, EUR, PLN та GBP, українська, англійська і польська мови, світла й темна теми. Є локальні резервні копії, експорт JSON/CSV та офлайн-режим після першого завантаження.

Без реклами, підписок та обов'язкової реєстрації. Фінансові записи зберігаються на пристрої. Для оновлення курсів валют потрібне інтернет-з'єднання. Застосунок не здійснює банківських платежів.

### English

**Short:** Track your personal finances across five currencies, with budgets, goals and clear analytics.

**Full:**

R Budget is a free personal finance tracker for managing income, expenses, accounts and transfers across multiple currencies. View balances, visual reports and the percentage breakdown of your income and spending.

Create category budgets and savings goals, and keep track of recurring payments. It supports UAH, USD, EUR, PLN and GBP, Ukrainian, English and Polish interfaces, light and dark themes, local backups and JSON/CSV export. Offline use is available after the app has loaded successfully.

No ads, subscriptions or mandatory registration. Financial records stay on your device. Internet access is needed to refresh exchange rates. R Budget records finances but does not execute bank payments.

### Polski

**Krótki:** Zarządzaj finansami w pięciu walutach: konta, budżety, cele i przejrzysta analityka.

**Pełny:**

R Budget to bezpłatna aplikacja do zarządzania finansami osobistymi w różnych walutach. Dodawaj konta, przychody, wydatki i przelewy, sprawdzaj salda, wykresy i procentową strukturę przychodów i wydatków.

Planuj budżety kategorii, ustalaj cele oszczędnościowe i kontroluj regularne płatności. Aplikacja obsługuje UAH, USD, EUR, PLN i GBP, język ukraiński, angielski i polski, motyw jasny i ciemny, lokalne kopie zapasowe oraz eksport JSON/CSV. Po pierwszym prawidłowym uruchomieniu dostępny jest tryb offline.

Bez reklam, subskrypcji i obowiązkowej rejestracji. Dane finansowe są przechowywane na urządzeniu. Do odświeżania kursów walut potrzebny jest internet. Aplikacja nie realizuje płatności bankowych.

## 6. Скриншоти й подача

Потрібен мінімум один справжній скриншот для кожної картки магазину, PNG, 1366×768 або більше для Windows, до 50 МБ. Рекомендовано 3–4 зображення: головна, рахунки, аналітика, бюджет/цілі. Зроби їх у тестовій копії програми з вигаданими сумами — не з особистими даними. Використовуй фактичний інтерфейс 2.5.0, не макети.

Після заповнення опису, скриншотів, ціни, рейтингу, політики й пакета надішли застосунок на сертифікацію Microsoft. Публікація не гарантована до її завершення.

Офіційні інструкції:
- https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps/how-to/microsoft-store
- https://learn.microsoft.com/en-us/windows/apps/publish/whats-new-individual-developer
- https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/pwa/screenshots-and-images
- https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/pwa/support-info
