# Развертывание на Render.com — Краткая инструкция

## TL;DR (Самое важное)

**Все автоматизировано!** После push в GitHub, Render автоматически:
- ✅ Собирает Docker образы
- ✅ Запускает контейнеры
- ✅ Применяет миграции БД
- ✅ Выдает вам live URL

**Вам нужно сделать:**
```powershell
# 1. Запустить скрипт подготовки (Windows)
.\scripts\deploy-render.ps1

# Или на Linux/Mac:
bash scripts/deploy-render.sh
```

**На Render.com:**
1. New → Blueprint
2. Выбрать репозиторий
3. Установить 2 переменные:
   - `JWT__Secret` = сильный ключ (32+ символа)
   - `OpenAI__ApiKey` = ваш ключ (опционально)
4. Deploy

**Готово!** Через ~15 минут приложение будет live. ✨

---

## Файлы что подготовлены

| Файл | Назначение |
|------|-----------|
| `render.yaml` | Конфиг для автоматического развертывания на Render |
| `docs/RENDER_DEPLOYMENT.md` | Подробное руководство на английском |
| `docs/RENDER_DEPLOYMENT_RU.md` | Подробное руководство на русском |
| `scripts/deploy-render.ps1` | Скрипт для Windows (автоматический push) |
| `scripts/deploy-render.sh` | Скрипт для Linux/Mac (автоматический push) |
| `backend/Dockerfile` | ✓ Уже готов |
| `frontend/Dockerfile` | ✓ Уже готов |

---

## Пошаговый процесс

### Этап 1: Подготовка локально (1–2 минуты)

**Windows:**
```powershell
cd e:\TestTask\Radency_.NET+AI_2025
.\scripts\deploy-render.ps1
```

**Linux/Mac:**
```bash
cd ~/your-repo
bash scripts/deploy-render.sh
```

Скрипт:
- ✓ Проверит структуру проекта
- ✓ Добавит файлы в git
- ✓ Закоммитит изменения
- ✓ Запушит в GitHub

### Этап 2: Создание blueprint на Render.com (3–5 минут)

1. Откройте https://render.com
2. Нажмите **Sign In** (или создайте аккаунт)
3. **Connect GitHub** и авторизуйтесь
4. Нажмите **New +** → **Blueprint**
5. Выберите свой репозиторий
6. Render автоматически найдет `render.yaml`
7. Нажмите **Create from Blueprint**

### Этап 3: Установка переменных окружения (2–3 минуты)

**Важные переменные для Backend:**

| Имя | Значение | Как получить |
|-----|----------|-------------|
| `JWT__Secret` | Сильный ключ 32+ символа | Генерируйте: `openssl rand -base64 32` или используйте любую строку 32+ символов |
| `JWT__Issuer` | `event-management-api` | Копируйте как есть |
| `JWT__Audience` | `event-management-app` | Копируйте как есть |
| `ASPNETCORE_ENVIRONMENT` | `Production` | Копируйте как есть |
| `OpenAI__ApiKey` | `sk-...` | Опционально: ваш ключ от OpenAI (если нужен AI Assistant) |
| `ConnectionStrings__DefaultConnection` | Автоматически | Render предоставит из PostgreSQL |

**Для Frontend:**

| Имя | Значение |
|-----|----------|
| `ANGULAR_API_URL` | `https://event-management-backend.onrender.com/api` |

> **Примечание:** Render создаст сервисы с точными именами из `render.yaml`, замените `event-management-backend` на фактическое имя

### Этап 4: Развертывание (5–10 минут)

1. Нажмите **Deploy** в Render Dashboard
2. Смотрите логи развертывания
3. Ожидайте ✅ успешного завершения для всех сервисов:
   - Backend
   - Frontend
   - PostgreSQL

Готово! 🎉

---

## Что происходит во время развертывания

```
Render получает push из GitHub
    ↓
Читает render.yaml
    ↓
Создает PostgreSQL БД (managed)
    ↓
Для backend:
  • Клонирует репозиторий
  • Запускает: docker build -f backend/Dockerfile .
  • Публикует образ в реестр Render
  • Запускает контейнер
  • Применяет миграции (DbSeeder)
    ↓
Для frontend:
  • Собирает Angular (npm run build)
  • Запускает Nginx с скомпилированным кодом
    ↓
Проверяет здоровье (health checks)
    ↓
Выдает URL: https://event-management-backend.onrender.com
            https://event-management-frontend.onrender.com
```

---

## Автоматическое обновление при push

После первого развертывания:

```
Вы сделали commit + push в main
    ↓
GitHub отправляет webhook Render
    ↓
Render автоматически:
  • Клонирует новый код
  • Пересобирает Docker образы
  • Перезапускает контейнеры
  • Обновляет live приложение
```

**Никаких ручных действий!** Приложение обновляется автоматически. 🚀

---

## Тестирование перед deployом

Если хотите протестировать локально перед push:

```powershell
# Пересобрать образы
docker-compose build --no-cache

# Запустить stack
docker-compose up -d

# Проверить здоровье
curl http://localhost:5000/health
Invoke-RestMethod http://localhost:5000/api/tags

# Смотреть логи
docker logs radency_netai_2025-backend-1
```

---

## Решение проблем

### Образы не собираются

**Симптом:** Build Failed в Render Dashboard

**Решение:**
1. Нажмите **View Logs** в сервисе
2. Прочитайте ошибку
3. Проверьте:
   - Правильный путь `dockerfilePath` в `render.yaml`
   - Наличие `package.json` или `.csproj`
   - Зависимости установлены

### Приложение падает после запуска

**Симптом:** Service crashed после развертывания

**Решение:**
1. Откройте **Logs** в Render Dashboard
2. Проверьте:
   - `JWT__Secret` установлена (не пусто!)
   - `ConnectionStrings__DefaultConnection` правильная
   - Все обязательные переменные заданы

### Frontend не видит Backend

**Симптом:** 404 или CORS errors в браузере

**Решение:**
- Проверьте `ANGULAR_API_URL` в переменных Frontend
- Убедитесь что это полный URL: `https://event-management-backend.onrender.com/api`
- Проверьте что Backend работает: `curl https://event-management-backend.onrender.com/health`

---

## Полезные команды

```powershell
# Сгенерировать сильный JWT Secret (Windows)
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([System.Guid]::NewGuid().ToString() + [System.Guid]::NewGuid().ToString()))

# Или просто используйте любую строку 32+ символов:
# "my_super_secure_jwt_secret_key_minimum_32_chars_long_123456"
```

```bash
# Сгенерировать сильный JWT Secret (Linux/Mac)
openssl rand -base64 32
# или
date | md5sum | base64
```

---

## Мониторинг и масштабирование

После развертывания на Render:

- **Logs:** View в Dashboard → Service → Logs
- **Metrics:** Смотрите CPU, Memory, Network в Dashboard
- **Upgrade:** Нажмите на план (free → paid) для лучше производительности
- **Auto-scaling:** Доступно на платных планах

---

## Что дальше?

✅ **Приложение развернуто**

Рекомендуем:
1. Проверить https://[ваш-бэкенд-url].onrender.com/swagger (Swagger UI)
2. Протестировать фронтенд: https://[ваш-фронтенд-url].onrender.com
3. Попробовать авторизацию (используйте seeded пользователей из `docs/TEST_DATA.md`)
4. Проверить AI Assistant (если включен)

---

## Ссылки

- [Render.com](https://render.com)
- [Render Docker Docs](https://render.com/docs/docker)
- [Render Blueprint Spec](https://render.com/docs/blueprint-spec)
- [PostgreSQL на Render](https://render.com/docs/databases)

---

**Все готово к развертыванию!** 🚀

Просто запустите скрипт и наслаждайтесь автоматическим deployом. ✨
