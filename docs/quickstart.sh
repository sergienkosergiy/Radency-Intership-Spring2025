#!/bin/bash

# Event Management System - Stage #2 Quick Start Script
# This script sets up and runs the complete application

set -e

echo "╔════════════════════════════════════════════════════════════╗"
echo "║  Event Management System - Stage #2 Quick Start            ║"
echo "║  Production-Ready with Tagging & AI Assistant              ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Check if docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if docker-compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "📋 Checking prerequisites..."
echo "   ✓ Docker found"
echo "   ✓ Docker Compose found"
echo ""

# Navigate to project directory
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

echo "📁 Project directory: $PROJECT_DIR"
echo ""

# Check for .env file
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Creating from example..."
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo "✓ Created .env from .env.example"
    else
        cat > .env << 'EOF'
# Database
DB_HOST=postgres
DB_USER=admin
DB_PASSWORD=admin
DB_NAME=EventManagementDb

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# OpenAI (Optional - leave empty for rule-based assistant)
OPENAI_API_KEY=
EOF
        echo "✓ Created default .env"
    fi
fi

echo ""
echo "🐳 Building Docker containers..."
echo ""

# Build and start containers
docker-compose build

echo ""
echo "🚀 Starting services..."
echo ""

docker-compose up -d

echo ""
echo "⏳ Waiting for services to be ready..."
sleep 5

# Check if services are running
if docker-compose ps | grep -q "Up"; then
    echo "✓ Services started successfully"
else
    echo "❌ Services failed to start"
    docker-compose logs
    exit 1
fi

echo ""
echo "📊 Service Status:"
docker-compose ps

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║  ✅ APPLICATION IS READY!                                   ║"
echo "╠════════════════════════════════════════════════════════════╣"
echo "║                                                            ║"
echo "║  🌐 Frontend:    http://localhost:4200                    ║"
echo "║  🔌 Backend:     http://localhost:5000                    ║"
echo "║  📚 Swagger:     http://localhost:5000/swagger            ║"
echo "║                                                            ║"
echo "║  📖 Documentation:                                         ║"
echo "║     - PROJECT_SUMMARY.md       (Overview)                 ║"
echo "║     - README.md                (Quick Start)              ║"
echo "║     - USAGE_EXAMPLES.md        (Practical Examples)       ║"
echo "║     - DOCUMENTATION_INDEX.md   (All Docs)                 ║"
echo "║                                                            ║"
echo "║  🤖 AI Assistant:                                          ║"
echo "║     - Available at: /assistant                            ║"
echo "║     - Rule-based mode (active)                            ║"
echo "║     - Optional: Add OPENAI_API_KEY to .env for GPT mode   ║"
echo "║                                                            ║"
echo "║  🏷️  Features:                                              ║"
echo "║     ✓ Tagging System (Create, Edit, Filter)              ║"
echo "║     ✓ AI Assistant (Q&A with Context)                    ║"
echo "║     ✓ Tag Display (List, Details, Calendar)              ║"
echo "║     ✓ User Authentication (JWT)                          ║"
echo "║     ✓ PostgreSQL Database                                ║"
echo "║                                                            ║"
echo "║  📊 First Steps:                                           ║"
echo "║     1. Open: http://localhost:4200                       ║"
echo "║     2. Create/Join an event                              ║"
echo "║     3. Add tags to your events                           ║"
echo "║     4. Filter events by tags                             ║"
echo "║     5. Ask AI Assistant a question                       ║"
echo "║                                                            ║"
echo "║  🛑 To Stop:                                               ║"
echo "║     docker-compose down                                  ║"
echo "║                                                            ║"
echo "║  📝 To View Logs:                                          ║"
echo "║     docker-compose logs -f backend                       ║"
echo "║     docker-compose logs -f frontend                      ║"
echo "║                                                            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Open in browser if possible
if command -v xdg-open &> /dev/null; then
    echo "🌐 Opening application in browser..."
    xdg-open "http://localhost:4200" &
elif command -v open &> /dev/null; then
    echo "🌐 Opening application in browser..."
    open "http://localhost:4200" &
else
    echo "📍 Open your browser and navigate to: http://localhost:4200"
fi

echo ""
echo "✨ Happy coding!"
