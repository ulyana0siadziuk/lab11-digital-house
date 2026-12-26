# Digital House (ЛР №11, безопасность)

Интернет-магазин цифровых товаров, вариант 3. Full-stack: Next.js-клиент из ЛР10 и Express API из ЛР8. Добавлены отзывы о товаре, очистка ввода, Helmet.js и CSP.

## Состав

- `server/` — API на порту **5318**, MongoDB `digital-house`
- `client/` — витрина Next.js на порту **5311**, `/api` проксируется на сервер

## Запуск

Нужны Node.js 20+ и MongoDB на `127.0.0.1:27017`.

```bash
# сервер
cd server
cp .env.example .env
npm install
npm run seed
npm start                 # защита включена
# npm run start:unsafe    # защита выключена: демонстрация XSS «до»

# клиент (в другом терминале)
cd client
npm install
npm run dev -- -p 5311
```

Открой http://localhost:5311/products → «Быстрый просмотр» → форма «Отзыв о товаре».

Проверочная нагрузка:

```html
Отличный курс! <img src=x onerror="alert('XSS PoC: ' + document.cookie)"><script>alert('XSS PoC')</script>
```

## Защита

- `server/src/utils/sanitize.js` — sanitize-html: в отзыве только `b, i, em, strong, br`
- `server/server.js` — Helmet и CSP (`script-src 'self'`)
- Режим `SECURITY=off` отключает очистку и Helmet, чтобы показать атаку до исправления

## Тесты сервера

```bash
cd server && npm test
```
