#!/bin/bash
set -e

echo '⚠️ WARNING: This will delete all data!'
read -p 'Are you sure? (yes/no): ' confirm

if [ "$confirm" == "yes" ]; then
  echo 'Stopping services...'
  docker-compose down -v
  echo 'Restarting services...'
  docker-compose up -d --build
  echo '✅ Database reset complete'
else
  echo 'Reset cancelled'
fi
