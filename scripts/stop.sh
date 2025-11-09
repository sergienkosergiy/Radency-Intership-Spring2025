#!/bin/bash
set -e
echo 'Stopping Event Management System...'
docker-compose down
echo '✅ All services stopped'
