# Документация развертывания

## Русский

### 📖 Для быстрого старта
- **[QUICK_DEPLOY_RU.md](./QUICK_DEPLOY_RU.md)** — Самое быстрое руководство (5 минут чтения)
  - TL;DR версия
  - Что делать пошагово
  - Самые частые ошибки

### 📚 Полное руководство
- **[RENDER_DEPLOYMENT_RU.md](./RENDER_DEPLOYMENT_RU.md)** — Детальное объяснение
  - Как работает автоматизация
  - Что происходит за кулисами
  - Все переменные окружения
  - Мониторинг и масштабирование

---

## English

### 📖 Quick Start
- **[Quick Deploy (short version coming)](#)** — Fast deployment guide

### 📚 Full Reference
- **[RENDER_DEPLOYMENT.md](./RENDER_DEPLOYMENT.md)** — Detailed documentation
  - Step-by-step deployment
  - Environment variables
  - Docker configuration
  - Troubleshooting

---

## Автоматизация

Используйте скрипты для быстрого развертывания:

```powershell
# Windows
.\scripts\deploy-render.ps1
```

```bash
# Linux/Mac
bash scripts/deploy-render.sh
```

Скрипты автоматически:
- ✅ Проверяют структуру проекта
- ✅ Коммитят изменения
- ✅ Пушат в GitHub
- ✅ Выводят инструкции

---

## Основные файлы конфигурации

| Файл | Описание |
|------|---------|
| `render.yaml` | Blueprint для автоматического развертывания на Render |
| `backend/Dockerfile` | Docker образ для .NET API |
| `frontend/Dockerfile` | Docker образ для Angular приложения |
| `docker-compose.yml` | Локальное развертывание для разработки |

---

## Переменные окружения

### Backend (ASP.NET Core)
- `ASPNETCORE_ENVIRONMENT` — Окружение (Production/Development)
- `JWT__Secret` — Ключ для подписи JWT токенов
- `JWT__Issuer` — Издатель токена
- `JWT__Audience` — Аудитория токена
- `ConnectionStrings__DefaultConnection` — Строка подключения к БД
- `OpenAI__ApiKey` — API ключ OpenAI (опционально)

### Frontend (Angular)
- `ANGULAR_API_URL` — URL API бэкенда

---

## Процесс развертывания

```
Local Development
       ↓
  git push to GitHub
       ↓
  Render receives webhook
       ↓
  render.yaml parsed
       ↓
  ├─ Backend: docker build → start container → run migrations
  ├─ Frontend: npm build → copy to nginx
  └─ Database: PostgreSQL service created
       ↓
  Health checks performed
       ↓
  Services assigned URLs
       ↓
  Application LIVE ✅
```

---

## Мониторинг

После развертывания на Render:
1. Откройте https://render.com/dashboard
2. Нажмите на сервис
3. Смотрите **Logs**, **Metrics**, **Events**

---

## Обновление приложения

После первого развертывания:

```powershell
# Просто делайте commits и pushes
git add .
git commit -m "Your changes"
git push origin main
```

Render автоматически:
- Пересобирает образы
- Перезапускает контейнеры
- Обновляет live приложение

---

## Нужна помощь?

1. Проверьте логи в Render Dashboard
2. Посетите [render.com/docs](https://render.com/docs)
3. Проверьте [RENDER_DEPLOYMENT_RU.md](./RENDER_DEPLOYMENT_RU.md) раздел "Решение проблем"

---

## Test Data

После развертывания приложение автоматически заполняется тестовыми данными:
- Пользователи, теги, события, участники

Подробнее в [TEST_DATA.md](./TEST_DATA.md)

---

**Готово к развертыванию!** 🚀
