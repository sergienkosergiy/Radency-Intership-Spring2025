# Развертывание на Render.com с Docker образами

## Краткий ответ

**Да, это полностью автоматизировано!** Render поддерживает развертывание Docker приложений через GitHub с автоматической сборкой образов. Вам не нужно вручную загружать образы — всё происходит автоматически.

---

## Как это работает (автоматизация)

### Вариант 1: Самый простой (рекомендуется)

Render **автоматически**:
1. Клонирует ваш репозиторий с GitHub
2. Находит `Dockerfile` в каталогах `backend/` и `frontend/`
3. Собирает Docker образы на серверах Render
4. Запускает контейнеры
5. Повторяет это при каждом push в GitHub

**Что вам нужно сделать:**
- Просто push код в GitHub
- Нажать в Render: "New → Blueprint"
- Выбрать ваш репозиторий
- Render сделает остальное автоматически ✅

---

## Развертывание пошагово

### Шаг 1: Подготовьте репозиторий

Убедитесь, что файлы есть в репозитории:
```
your-repo/
├── render.yaml                 # ← Уже создан
├── docker-compose.yml          
├── backend/
│   ├── Dockerfile             # ← Нужен
│   └── src/
├── frontend/
│   ├── Dockerfile             # ← Нужен
│   └── src/
└── docs/
    └── RENDER_DEPLOYMENT.md
```

**Проверьте Dockerfile'ы:**

**backend/Dockerfile** (должен быть похож на):
```dockerfile
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY . .
RUN dotnet restore ./src/EventManagement.API/EventManagement.API.csproj
RUN dotnet publish ./src/EventManagement.API/EventManagement.API.csproj -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 80
ENTRYPOINT ["dotnet", "EventManagement.API.dll"]
```

**frontend/Dockerfile** (должен быть похож на):
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist/event-management /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Шаг 2: Push в GitHub

```powershell
cd e:\TestTask\Radency_.NET+AI_2025
git add .
git commit -m "Add Render deployment configuration"
git push origin main
```

### Шаг 3: Подключите Render к GitHub

1. Перейдите на [render.com](https://render.com)
2. Нажмите **Sign In** (или Create Account)
3. Нажмите **Connect GitHub** и авторизуйтесь
4. Дайте Render доступ к вашему репозиторию

### Шаг 4: Создайте Blueprint (автоматическое развертывание)

1. Нажмите **New +** → **Blueprint**
2. Выберите свой репозиторий
3. Render автоматически найдет `render.yaml`
4. Нажмите **Create from Blueprint**

### Шаг 5: Установите переменные окружения

В Render Dashboard:

**Для Backend:**
| Переменная | Значение | Примечание |
|-----------|----------|-----------|
| `ASPNETCORE_ENVIRONMENT` | `Production` | |
| `JWT__Secret` | `[генерируйте сильный ключ 32+ символа]` | **Важно: скопируйте безопасно** |
| `JWT__Issuer` | `event-management-api` | |
| `JWT__Audience` | `event-management-app` | |
| `ConnectionStrings__DefaultConnection` | `[автозаполнится из БД Render]` | Render предоставит |
| `OpenAI__ApiKey` | `sk-...` | Только если используете AI Assistant |

**Для Frontend:**
| Переменная | Значение |
|-----------|----------|
| `ANGULAR_API_URL` | `https://[имя-бэкенд-сервиса].onrender.com/api` |

### Шаг 6: Запустите развертывание

1. Нажмите **Deploy** в Render Dashboard
2. Подождите 5–10 минут
3. Render будет:
   - Клонировать ваш репозиторий
   - Собирать Docker образы
   - Запускать контейнеры
   - Проверять здоровье приложений

---

## Автоматизация при каждом push

После первого развертывания Render будет **автоматически**:

1. Следить за вашим GitHub репозиторием
2. При каждом push в `main`:
   - Пересобирать Docker образы
   - Перезапускать сервисы
   - Обновлять приложение live

**Это полностью автоматизировано!** 🚀

---

## Как это выглядит в `render.yaml`

```yaml
services:
  - type: web
    name: event-management-backend
    env: docker                    # ← Render собирает Docker
    dockerfilePath: ./backend/Dockerfile
    region: oregon
    plan: free
    healthCheckPath: /health
    
  - type: web
    name: event-management-frontend
    env: docker                    # ← Render собирает Docker
    dockerfilePath: ./frontend/Dockerfile
    region: oregon
    plan: free
    
  - type: pserv
    name: eventmanagement-db
    plan: free
    postgresMajorVersion: 16
```

Ключевое: `env: docker` говорит Render собирать Docker образы автоматически.

---

## Мониторинг развертывания

В Render Dashboard вы увидите:

```
✅ Backend Service
   - Build: ✓ (Построен Docker образ)
   - Deploy: ✓ (Запущен контейнер)
   - Health: ✓ (Проверка здоровья пройдена)
   - Live at: https://event-management-backend.onrender.com

✅ Frontend Service
   - Build: ✓
   - Deploy: ✓
   - Health: ✓
   - Live at: https://event-management-frontend.onrender.com

✅ Database
   - Status: Healthy
```

---

## Если что-то пошло не так

### Ошибка сборки Docker образа

**Решение:** Нажмите **View Logs** в Render Dashboard и проверьте ошибку.

Часто это:
- Неправильный путь в `dockerfilePath`
- Отсутствие зависимостей в `package.json` или `.csproj`
- Проблема с базой данных

### Контейнер падает при запуске

**Решение:** Проверьте переменные окружения:

```bash
# В Render Dashboard → Service → Environment
# Убедитесь что установлены:
# - JWT__Secret (не пусто!)
# - ConnectionStrings__DefaultConnection (правильно)
```

### Фронтенд не может подключиться к бэкенду

**Решение:** Обновите `ANGULAR_API_URL`:

```
ANGULAR_API_URL = https://[точное-имя-бэкенд-сервиса].onrender.com/api
```

---

## Команды для локального тестирования (опционально)

Перед push в GitHub, можете протестировать локально:

```powershell
# Собрать backend образ
docker build -f backend/Dockerfile -t event-backend:test .

# Собрать frontend образ
docker build -f frontend/Dockerfile -t event-frontend:test .

# Запустить с docker-compose (текущий файл уже работает)
docker-compose up -d
```

---

## Итоговый процесс (быстро)

| Шаг | Действие | Время | Кто делает |
|-----|----------|-------|-----------|
| 1 | Push в GitHub | 1 мин | Вы |
| 2 | Открыть render.com | 1 мин | Вы |
| 3 | Нажать "New → Blueprint" | 1 мин | Вы |
| 4 | Выбрать репозиторий | 1 мин | Вы |
| 5 | Установить env переменные | 2 мин | Вы |
| 6 | Нажать Deploy | - | **Render автоматически** |
| 7 | Сборка Docker образов | 3–5 мин | **Render** ✅ |
| 8 | Запуск контейнеров | 2 мин | **Render** ✅ |
| 9 | Проверка здоровья | 1 мин | **Render** ✅ |
| **Total** | **Приложение live** | **~15 мин** | **Вы + Render** |

---

## Что происходит за кулисами (техническое)

1. **Render получает push уведомление от GitHub** (webhook)
2. **Клонирует репозиторий** на свой сервер
3. **Читает `render.yaml`** и находит сервисы
4. **Для каждого сервиса с `env: docker`:**
   - Запускает `docker build -f [dockerfilePath] .`
   - Пушит образ в приватный реестр Render
   - Запускает контейнер: `docker run [image] [env vars]`
5. **Проверяет здоровье** (healthcheck)
6. **Ставит на балансировщик** и выдает URL

**Всё автоматически!** 🎯

---

## Ссылки

- [Render Docker Docs](https://render.com/docs/docker)
- [Render Blueprint Docs](https://render.com/docs/blueprint-spec)
- [PostgreSQL на Render](https://render.com/docs/databases)

---

**Итог:** После push в GitHub всё происходит полностью автоматически. Вам не нужно собирать образы вручную или что-то загружать. Render сделает это за вас! 🚀
