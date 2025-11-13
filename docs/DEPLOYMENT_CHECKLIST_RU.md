# ✅ Чек-лист для развертывания на Render.com

## Предполагаемая подготовка

### Локально ✓

- [x] `Program.cs` обновлен для чтения переменной `PORT` (Render инжектирует)
- [x] `render.yaml` создан в корне репозитория
- [x] `backend/Dockerfile` готов и протестирован
- [x] `frontend/Dockerfile` готов и протестирован
- [x] `docker-compose.yml` работает локально
- [x] Тестовые данные добавлены в БД (seeder работает)
- [x] API здоров: `GET /health` возвращает 200
- [x] Swagger доступен: `GET /swagger`

### Документация ✓

- [x] `docs/RENDER_DEPLOYMENT.md` (English) — полное руководство
- [x] `docs/RENDER_DEPLOYMENT_RU.md` (Русский) — полное руководство
- [x] `docs/QUICK_DEPLOY_RU.md` (Русский) — быстрый старт
- [x] `docs/DEPLOYMENT_INDEX.md` — индекс документации
- [x] `docs/TEST_DATA.md` — информация о тестовых данных

### Скрипты ✓

- [x] `scripts/deploy-render.ps1` — для Windows
- [x] `scripts/deploy-render.sh` — для Linux/Mac

---

## Что нужно перед развертыванием

### На GitHub

- [ ] Убедитесь что репозиторий на GitHub (https://github.com/your-account/your-repo)
- [ ] Все файлы закоммичены и запушены:
  ```bash
  git status  # должно быть "nothing to commit"
  git log --oneline | head -5  # проверить commits
  ```

### На Render.com

- [ ] Создан аккаунт на https://render.com
- [ ] GitHub аккаунт подключен к Render
- [ ] Репозиторий видим в списке при выборе Blueprint

### Переменные окружения

Подготовьте:

```
JWT__Secret = [ваша сгенерированная строка 32+ символа]
OpenAI__ApiKey = [если нужен AI Assistant, опционально]
```

Примеры генерации:

**PowerShell:**
```powershell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RNGCryptoServiceProvider]::new()
$rng.GetBytes($bytes)
[Convert]::ToBase64String($bytes)
```

**Bash:**
```bash
openssl rand -base64 32
```

---

## Процесс развертывания (по шагам)

### Шаг 1: Подготовка кода (1–2 минуты)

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

### Шаг 2: Render Dashboard (3–5 минут)

1. Откройте https://render.com → Sign In
2. Dashboard → **New +** → **Blueprint**
3. Выберите репозиторий
4. Render найдет `render.yaml`
5. Нажмите **Create from Blueprint**

### Шаг 3: Переменные окружения (2–3 минуты)

В каждом сервисе (Backend / Frontend) нажмите **Environment**:

**Backend переменные:**
```
ASPNETCORE_ENVIRONMENT = Production
JWT__Secret = [ваша сгенерированная строка]
JWT__Issuer = event-management-api
JWT__Audience = event-management-app
OpenAI__ApiKey = [опционально]
```

**Frontend переменные:**
```
ANGULAR_API_URL = https://event-management-backend.onrender.com/api
```

> Замените `event-management-backend` на фактическое имя сервиса

### Шаг 4: Deploy (7–10 минут)

1. Нажмите **Deploy** в Render Dashboard
2. Смотрите логи развертывания
3. Ожидайте ✅ зеленых галок:
   - Backend service: ✅ Deployed
   - Frontend service: ✅ Deployed
   - Database: ✅ Created

### Шаг 5: Проверка (2–3 минуты)

**Backend:**
```bash
curl https://event-management-backend.onrender.com/health
curl https://event-management-backend.onrender.com/api/tags
```

**Frontend:**
```
Откройте в браузере: https://event-management-frontend.onrender.com
```

**Swagger API:**
```
https://event-management-backend.onrender.com/swagger
```

---

## Частые ошибки при развертывании

### ❌ "Build failed: dockerfile not found"

**Решение:**
- Проверьте `render.yaml` → `dockerfilePath` должен быть правильным
- `backend/Dockerfile` и `frontend/Dockerfile` должны быть в корне backend/frontend папок

### ❌ "Service crashed" после запуска

**Решение:**
1. Откройте Logs сервиса
2. Проверьте что установлены все обязательные переменные:
   - `JWT__Secret` не пусто
   - `ConnectionStrings__DefaultConnection` установлена

### ❌ "Frontend не может достучаться до Backend"

**Решение:**
- Проверьте `ANGULAR_API_URL` на Frontend сервисе
- URL должен быть полный: `https://event-management-backend.onrender.com/api`
- Убедитесь что Backend работает: `curl https://[backend-url].onrender.com/health`

### ❌ "Database connection refused"

**Решение:**
1. Проверьте что PostgreSQL сервис создан и running
2. Скопируйте Internal Database URL из PostgreSQL сервиса
3. Вставьте в `ConnectionStrings__DefaultConnection` Backend сервиса

---

## После успешного развертывания

### Что работает

- ✅ Backend API на `https://event-management-backend.onrender.com`
- ✅ Frontend на `https://event-management-frontend.onrender.com`
- ✅ PostgreSQL управляемая БД
- ✅ Автоматическое обновление при push в GitHub

### Что дальше

1. **Протестируйте приложение:**
   - Откройте frontend URL в браузере
   - Авторизуйтесь (используйте seeded user: alice@example.com / password1)
   - Тестируйте events, tags, assistant

2. **Мониторинг:**
   - Смотрите логи: Dashboard → Service → Logs
   - Смотрите метрики: Dashboard → Service → Metrics

3. **Обновления:**
   - Просто делайте commits и push в main
   - Render автоматически пересоберет и обновит

---

## Полезные ссылки

- [Render.com Dashboard](https://render.com/dashboard)
- [Render Docker Docs](https://render.com/docs/docker)
- [Render Blueprint Spec](https://render.com/docs/blueprint-spec)
- [PostgreSQL на Render](https://render.com/docs/databases)
- [Render Support](https://support.render.com)

---

## Рекомендуемые команды для локального тестирования

Перед push, проверьте локально:

```powershell
# Пересобрать образы
docker-compose build --no-cache

# Запустить
docker-compose up -d

# Проверить здоровье
Invoke-RestMethod http://localhost:5000/health
Invoke-RestMethod http://localhost:5000/api/tags

# Логи
docker logs radency_netai_2025-backend-1
docker logs radency_netai_2025-frontend-1
```

---

## Итоговый чек-лист (прямо перед deployом)

- [ ] Все файлы закоммичены и запушены в GitHub
- [ ] `render.yaml` присутствует в корне репозитория
- [ ] `backend/Dockerfile` и `frontend/Dockerfile` есть
- [ ] GitHub репозиторий подключен к Render
- [ ] Подготовлены значения для переменных окружения:
  - [ ] `JWT__Secret` (32+ символа)
  - [ ] `OpenAI__ApiKey` (если нужен)
- [ ] Прочитана документация в `docs/QUICK_DEPLOY_RU.md`

---

**Вы готовы к развертыванию!** 🚀

Просто следуйте шагам выше и через 15 минут приложение будет live на Render.com.
