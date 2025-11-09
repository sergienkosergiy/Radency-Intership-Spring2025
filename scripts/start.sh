#!/bin/bash
set -euo pipefail

echo 'Starting Event Management System...'

if [ ! -f .env ]; then
  echo 'Creating .env from .env.example...'
  cp .env.example .env
  echo 'Edit .env with your configuration and re-run this script.'
  exit 1
fi

docker-compose up -d --build

echo 'Waiting for services to be ready...'
sleep 10

docker-compose ps

echo ''
echo '✅ Event Management System is running!'
echo ' Frontend: http://localhost:4200'
echo ' Backend API: http://localhost:5000'
echo ' Swagger: http://localhost:5000/swagger'
echo ''
echo 'View logs: docker-compose logs -f'
echo 'Stop services: ./scripts/stop.sh'
