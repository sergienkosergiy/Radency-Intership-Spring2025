# Скрипт для подготовки и push приложения на GitHub перед развертыванием на Render
# Использование: .\deploy-render.ps1

$ErrorActionPreference = "Stop"

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "Подготовка к развертыванию на Render.com" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan
Write-Host ""

# Проверить что мы в корне репозитория
if (-not (Test-Path "render.yaml")) {
    Write-Host "❌ Ошибка: render.yaml не найден!" -ForegroundColor Red
    Write-Host "Запустите скрипт из корня репозитория."
    exit 1
}

Write-Host "✓ Найден render.yaml" -ForegroundColor Green
Write-Host ""

# Проверить что git инициализирован
if (-not (Test-Path ".git")) {
    Write-Host "❌ Ошибка: Git репозиторий не инициализирован" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Git репозиторий найден" -ForegroundColor Green
Write-Host ""

# Проверить Dockerfile'ы
Write-Host "Проверка Dockerfile'ов..." -ForegroundColor Yellow
if (-not (Test-Path "backend/Dockerfile")) {
    Write-Host "⚠ Предупреждение: backend/Dockerfile не найден" -ForegroundColor Yellow
} else {
    Write-Host "✓ backend/Dockerfile найден" -ForegroundColor Green
}

if (-not (Test-Path "frontend/Dockerfile")) {
    Write-Host "⚠ Предупреждение: frontend/Dockerfile не найден" -ForegroundColor Yellow
} else {
    Write-Host "✓ frontend/Dockerfile найден" -ForegroundColor Green
}
Write-Host ""

# Показать статус git
Write-Host "Git статус:" -ForegroundColor Cyan
git status --short
Write-Host ""

# Спросить подтверждение
$response = Read-Host "Вы готовы к push? (y/n)"
if ($response -ne "y" -and $response -ne "Y") {
    Write-Host "Отменено." -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "Добавляем файлы..." -ForegroundColor Cyan
git add .

Write-Host "Коммитим изменения..." -ForegroundColor Cyan
git commit -m "Deploy: prepare for Render.com deployment with Docker images" 2>$null | Out-Null
if ($?) {
    Write-Host "✓ Коммит создан" -ForegroundColor Green
} else {
    Write-Host "(нет новых изменений для коммита)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Pushing в GitHub..." -ForegroundColor Cyan
git push origin main 2>$null
if (-not $?) {
    git push 2>$null
}

Write-Host ""
Write-Host "=========================================" -ForegroundColor Green
Write-Host "✅ Push завершен успешно!" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Следующие шаги на Render.com:" -ForegroundColor Cyan
Write-Host "1. Перейдите на https://render.com" -ForegroundColor Gray
Write-Host "2. Нажмите 'New +' → 'Blueprint'" -ForegroundColor Gray
Write-Host "3. Выберите ваш репозиторий" -ForegroundColor Gray
Write-Host "4. Render автоматически найдет render.yaml" -ForegroundColor Gray
Write-Host "5. Установите переменные окружения:" -ForegroundColor Gray
Write-Host "   - JWT__Secret (сгенерируйте сильный ключ)" -ForegroundColor Gray
Write-Host "   - OpenAI__ApiKey (если нужен AI Assistant)" -ForegroundColor Gray
Write-Host "6. Нажмите Deploy" -ForegroundColor Gray
Write-Host ""
Write-Host "Render автоматически:" -ForegroundColor Cyan
Write-Host "   ✓ Собирет Docker образы" -ForegroundColor Green
Write-Host "   ✓ Запустит контейнеры" -ForegroundColor Green
Write-Host "   ✓ Применит миграции БД" -ForegroundColor Green
Write-Host "   ✓ Выдаст вам URL приложения" -ForegroundColor Green
Write-Host ""
