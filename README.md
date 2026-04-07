# TestTask_260407

GreenApi — тестовое задание на позицию "Девопс разработчик"

## Эндпоинты

Базовый URL: `https://api.green-api.com/waInstance{idInstance}/{method}/{apiTokenInstance}`

- `getSettings` (GET) — настройки инстанса
- `getStateInstance` (GET) — состояние инстанса
- `sendMessage` (POST) — отправка сообщения
- `sendFileByUrl` (POST) — отправка файла по URL

## Локальная разработка

Установка Hugo — Windows: `choco install hugo-extended -y`, Linux: `sudo apt install hugo`

```bash
cd green-api-client
hugo server
```

## Деплой

```bash
docker compose up --build -d
```
Кастомные параметры задать в `.env`:

| Переменная | Описание | По умолчанию |
|------------|----------|--------------|
| `APP_PORT` | Порт на хосте | `80` |
| `HUGO_BASEURL` | Базовый URL сайта | `/` |

## Стек

Hugo, Nginx, Docker, Bootstrap 5
