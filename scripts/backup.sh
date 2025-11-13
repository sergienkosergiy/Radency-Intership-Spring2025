#!/bin/bash
set -e
BACKUP_FILE="backup_$(date +%Y%m%d_%H%M%S).sql"
echo "Creating backup: $BACKUP_FILE"
docker-compose exec -T postgres pg_dump -U admin eventmanagement > $BACKUP_FILE
echo "✅ Backup created: $BACKUP_FILE"
