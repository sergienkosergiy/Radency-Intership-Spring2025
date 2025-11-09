# Event Management System

[Русская версия документации](#event-management-system-1)

## Overview
Event Management System is a web application for organizing and managing events. Users can create events, participate in them, and manage their event calendar.

## Project Structure
```
├── backend/                  # .NET Core backend
│   ├── src/
│   │   ├── EventManagement.API/            # API layer
│   │   ├── EventManagement.Application/    # Application layer
│   │   ├── EventManagement.Domain/         # Domain layer
│   │   └── EventManagement.Infrastructure/ # Infrastructure layer
│   └── Dockerfile
├── frontend/                 # Angular frontend
│   ├── src/
│   │   ├── app/            # Application components
│   │   ├── assets/         # Static assets
│   │   └── environments/   # Environment configurations
│   ├── Dockerfile
│   └── nginx.conf
└── scripts/                 # Utility scripts
    ├── backup.sh
    ├── logs.sh
    ├── reset.sh
    ├── start.sh
    └── stop.sh
```

## Technologies
- Backend:
  - .NET 8
  - Entity Framework Core
  - PostgreSQL
  - JWT Authentication
- Frontend:
  - Angular 17
  - Tailwind CSS
  - TypeScript

## How to Run

### Prerequisites
- .NET 8 SDK
- Node.js 18+ and npm
- PostgreSQL 16

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend/src/EventManagement.API
   ```
2. Run the application:
   ```bash
   dotnet run
   ```
The API will be available at http://localhost:7000

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Start the development server:
   ```bash
   ng serve
   ```
The application will be available at http://localhost:4200

## Test Accounts
1. Admin User:
   - Email: alice@example.com
   - Password: password1

2. Regular User:
   - Email: bob@example.com
   - Password: password2

3. Test User:
   - Email: test@test.com
   - Password: Test123!

## API Documentation
Swagger UI is available at http://localhost:7000/swagger

## Features
- User Authentication
- Event Creation and Management
- Event Categories
- Event Participation
- Calendar View
- User Profile Management

## Testing

### Backend Tests
The backend uses xUnit for unit and integration tests.

1. Navigate to the backend directory:
   ```bash
   cd backend/src/EventManagement.API
   ```

2. Run all tests:
   ```bash
   dotnet test
   ```

3. Run tests with coverage:
   ```bash
   dotnet test /p:CollectCoverage=true /p:CoverletOutputFormat=cobertura
   ```

### Frontend Tests

#### Unit Tests
The frontend uses Jasmine and Karma for unit tests.

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Run unit tests:
   ```bash
   ng test
   ```

3. Run unit tests with coverage:
   ```bash
   ng test --code-coverage
   ```
Coverage report will be available in the `frontend/coverage` directory.

#### End-to-End Tests
The frontend uses Cypress for E2E testing.

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Open Cypress Test Runner:
   ```bash
   npx cypress open
   ```

3. Run Cypress tests in headless mode:
   ```bash
   npx cypress run
   ```

### Continuous Integration
The project includes GitHub Actions workflows for automated testing:
- Backend tests run on every push and pull request
- Frontend unit tests run on every push and pull request
- E2E tests run on pull requests to main branch

## Docker Support
The application can be containerized using Docker:
```bash
docker-compose up -d
```

## Demo video and English overview

A new documentation folder `docs/video` was added to the repository. It contains:

- `README.md` — instructions on how to add and use a demo video for the project.
- `overview_en.md` — an English overview of how the application works, typical flows and troubleshooting tips.

If you want to include a demo video file directly in the repo, add `demo.mp4` (or similar) to `docs/video`.
For public demos, consider uploading the video to YouTube or Vimeo and adding the public link to `docs/video/overview_en.md`.

---

# Event Management System

## Обзор
Event Management System - это веб-приложение для организации и управления мероприятиями. Пользователи могут создавать события, участвовать в них и управлять своим календарем событий.

## Структура проекта
```
├── backend/                  # .NET Core бэкенд
│   ├── src/
│   │   ├── EventManagement.API/            # API слой
│   │   ├── EventManagement.Application/    # Слой приложения
│   │   ├── EventManagement.Domain/         # Доменный слой
│   │   └── EventManagement.Infrastructure/ # Инфраструктурный слой
│   └── Dockerfile
├── frontend/                 # Angular фронтенд
│   ├── src/
│   │   ├── app/            # Компоненты приложения
│   │   ├── assets/         # Статические ресурсы
│   │   └── environments/   # Конфигурации окружения
│   ├── Dockerfile
│   └── nginx.conf
└── scripts/                 # Вспомогательные скрипты
    ├── backup.sh
    ├── logs.sh
    ├── reset.sh
    ├── start.sh
    └── stop.sh
```

## Технологии
- Бэкенд:
  - .NET 8
  - Entity Framework Core
  - PostgreSQL
  - JWT Аутентификация
- Фронтенд:
  - Angular 17
  - Tailwind CSS
  - TypeScript

## Как запустить

### Предварительные требования
- .NET 8 SDK
- Node.js 18+ и npm
- PostgreSQL 16

### Настройка бэкенда
1. Перейдите в директорию бэкенда:
   ```bash
   cd backend/src/EventManagement.API
   ```
2. Запустите приложение:
   ```bash
   dotnet run
   ```
API будет доступно по адресу http://localhost:7000

### Настройка фронтенда
1. Перейдите в директорию фронтенда:
   ```bash
   cd frontend
   ```
2. Установите зависимости:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Запустите сервер разработки:
   ```bash
   ng serve
   ```
Приложение будет доступно по адресу http://localhost:4200

## Тестовые аккаунты
1. Администратор:
   - Email: alice@example.com
   - Пароль: password1

2. Обычный пользователь:
   - Email: bob@example.com
   - Пароль: password2

3. Тестовый пользователь:
   - Email: test@test.com
   - Пароль: Test123!

## Документация API
Swagger UI доступен по адресу http://localhost:7000/swagger

## Функциональность
- Аутентификация пользователей
- Создание и управление событиями
- Категории событий
- Участие в событиях
- Календарный вид
- Управление профилем пользователя

## Тестирование

### Тесты бэкенда
Бэкенд использует xUnit для модульных и интеграционных тестов.

1. Перейдите в директорию бэкенда:
   ```bash
   cd backend/src/EventManagement.API
   ```

2. Запустите все тесты:
   ```bash
   dotnet test
   ```

3. Запустите тесты с покрытием:
   ```bash
   dotnet test /p:CollectCoverage=true /p:CoverletOutputFormat=cobertura
   ```

### Тесты фронтенда

#### Модульные тесты
Фронтенд использует Jasmine и Karma для модульных тестов.

1. Перейдите в директорию фронтенда:
   ```bash
   cd frontend
   ```

2. Запустите модульные тесты:
   ```bash
   ng test
   ```

3. Запустите тесты с покрытием:
   ```bash
   ng test --code-coverage
   ```
Отчет о покрытии будет доступен в директории `frontend/coverage`.

#### End-to-End тесты
Фронтенд использует Cypress для E2E-тестирования.

1. Перейдите в директорию фронтенда:
   ```bash
   cd frontend
   ```

2. Откройте Cypress Test Runner:
   ```bash
   npx cypress open
   ```

3. Запустите тесты Cypress в безголовом режиме:
   ```bash
   npx cypress run
   ```

### Непрерывная интеграция
Проект включает в себя рабочие процессы GitHub Actions для автоматизированного тестирования:
- Тесты бэкенда запускаются при каждом push и pull request
- Модульные тесты фронтенда запускаются при каждом push и pull request
- E2E-тесты запускаются при pull request в ветку main

## Поддержка Docker
Приложение можно запустить в контейнерах Docker:
```bash
docker-compose up -d
```
- Docs: API/Architecture/Deployment/Contributing

Quick start with Docker
1. Copy .env.example to .env and fill values
2. docker-compose up -d --build
3. Frontend: http://localhost:4200
4. Backend: http://localhost:5000
5. Swagger: http://localhost:5000/swagger

See full documentation below and in docs/*.md.

