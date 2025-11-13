#!/bin/bash

# Wait for PostgreSQL to be ready
echo "Waiting for PostgreSQL to be ready..."
until pg_isready -h postgres -U admin; do
  sleep 1
done

# Create database if it doesn't exist
echo "Creating eventmanagement database..."
PGPASSWORD=$POSTGRES_PASSWORD psql -h postgres -U admin -tc "SELECT 1 FROM pg_database WHERE datname = 'eventmanagement'" | grep -q 1 || PGPASSWORD=$POSTGRES_PASSWORD psql -h postgres -U admin -c "CREATE DATABASE eventmanagement;"

echo "PostgreSQL setup complete"
