#!/bin/bash
# Скрипт для подготовки и push приложения на GitHub перед развертыванием на Render

set -e

echo "========================================="
echo "Подготовка к развертыванию на Render.com"
echo "========================================="
echo ""

# Проверить что мы в корне репозитория
if [ ! -f "render.yaml" ]; then
    echo "❌ Ошибка: render.yaml не найден!"
    echo "Запустите скрипт из корня репозитория."
    exit 1
fi

echo "✓ Найден render.yaml"
echo ""

# Проверить что git инициализирован
if [ ! -d ".git" ]; then
    echo "❌ Ошибка: Git репозиторий не инициализирован"
    exit 1
fi

echo "✓ Git репозиторий найден"
echo ""

# Проверить Dockerfile'ы
echo "Проверка Dockerfile'ов..."
if [ ! -f "backend/Dockerfile" ]; then
    echo "⚠ Предупреждение: backend/Dockerfile не найден"
else
    echo "✓ backend/Dockerfile найден"
fi

if [ ! -f "frontend/Dockerfile" ]; then
    echo "⚠ Предупреждение: frontend/Dockerfile не найден"
else
    echo "✓ frontend/Dockerfile найден"
fi
echo ""

# Показать статус git
echo "Git статус:"
git status --short
echo ""

# Спросить подтверждение
read -p "Вы готовы к push? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Отменено."
    exit 1
fi

echo ""
echo "Добавляем файлы..."
git add .

echo "Коммитим изменения..."
git commit -m "Deploy: prepare for Render.com deployment with Docker images" || echo "(нет изменений для коммита)"

echo ""
echo "Pushing в GitHub..."
git push origin main || git push

echo ""
echo "========================================="
echo "✅ Push завершен успешно!"
echo "========================================="
echo ""
echo "Следующие шаги на Render.com:"
echo "1. Перейдите на https://render.com"
echo "2. Нажмите 'New +' → 'Blueprint'"
echo "3. Выберите ваш репозиторий"
echo "4. Render автоматически найдет render.yaml"
echo "5. Установите переменные окружения:"
echo "   - JWT__Secret (сгенерируйте сильный ключ)"
echo "   - OpenAI__ApiKey (если нужен AI Assistant)"
echo "6. Нажмите Deploy"
echo ""
echo "Render автоматически:"
echo "   ✓ Собирет Docker образы"
echo "   ✓ Запустит контейнеры"
echo "   ✓ Применит миграции БД"
echo "   ✓ Выдаст вам URL приложения"
echo ""
