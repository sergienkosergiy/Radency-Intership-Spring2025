@echo off
REM Event Management System - Stage #2 Quick Start Script (Windows)
REM This script sets up and runs the complete application

setlocal enabledelayedexpansion

cls
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║  Event Management System - Stage #2 Quick Start            ║
echo ║  Production-Ready with Tagging & AI Assistant              ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Check if docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not installed. Please install Docker Desktop first.
    pause
    exit /b 1
)

REM Check if docker-compose is installed
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker Compose is not installed. Please install Docker Desktop first.
    pause
    exit /b 1
)

echo 📋 Checking prerequisites...
echo    ✓ Docker found
echo    ✓ Docker Compose found
echo.

REM Get project directory
set "PROJECT_DIR=%~dp0"
cd /d "%PROJECT_DIR%"

echo 📁 Project directory: %PROJECT_DIR%
echo.

REM Check for .env file
if not exist ".env" (
    echo ⚠️  .env file not found. Creating default...
    (
        echo # Database
        echo DB_HOST=postgres
        echo DB_USER=admin
        echo DB_PASSWORD=admin
        echo DB_NAME=EventManagementDb
        echo.
        echo # Authentication
        echo JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
        echo.
        echo # OpenAI (Optional - leave empty for rule-based assistant^)
        echo OPENAI_API_KEY=
    ) > .env
    echo ✓ Created default .env
)

echo.
echo 🐳 Building Docker containers...
echo.

call docker-compose build
if errorlevel 1 (
    echo ❌ Docker build failed
    pause
    exit /b 1
)

echo.
echo 🚀 Starting services...
echo.

call docker-compose up -d
if errorlevel 1 (
    echo ❌ Failed to start services
    call docker-compose logs
    pause
    exit /b 1
)

echo.
echo ⏳ Waiting for services to be ready... (5 seconds^)
timeout /t 5 /nobreak

echo.
echo 📊 Service Status:
call docker-compose ps

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║  ✅ APPLICATION IS READY!                                   ║
echo ╠════════════════════════════════════════════════════════════╣
echo ║                                                            ║
echo ║  🌐 Frontend:    http://localhost:4200                    ║
echo ║  🔌 Backend:     http://localhost:5000                    ║
echo ║  📚 Swagger:     http://localhost:5000/swagger            ║
echo ║                                                            ║
echo ║  📖 Documentation:                                         ║
echo ║     - PROJECT_SUMMARY.md       (Overview^)                 ║
echo ║     - README.md                (Quick Start^)              ║
echo ║     - USAGE_EXAMPLES.md        (Practical Examples^)       ║
echo ║     - DOCUMENTATION_INDEX.md   (All Docs^)                 ║
echo ║                                                            ║
echo ║  🤖 AI Assistant:                                          ║
echo ║     - Available at: /assistant                            ║
echo ║     - Rule-based mode (active^)                            ║
echo ║     - Optional: Add OPENAI_API_KEY to .env for GPT mode   ║
echo ║                                                            ║
echo ║  🏷️  Features:                                              ║
echo ║     ✓ Tagging System (Create, Edit, Filter^)              ║
echo ║     ✓ AI Assistant (Q&A with Context^)                    ║
echo ║     ✓ Tag Display (List, Details, Calendar^)              ║
echo ║     ✓ User Authentication (JWT^)                          ║
echo ║     ✓ PostgreSQL Database                                ║
echo ║                                                            ║
echo ║  📊 First Steps:                                           ║
echo ║     1. Open: http://localhost:4200                       ║
echo ║     2. Create/Join an event                              ║
echo ║     3. Add tags to your events                           ║
echo ║     4. Filter events by tags                             ║
echo ║     5. Ask AI Assistant a question                       ║
echo ║                                                            ║
echo ║  🛑 To Stop:                                               ║
echo ║     docker-compose down                                  ║
echo ║                                                            ║
echo ║  📝 To View Logs:                                          ║
echo ║     docker-compose logs -f backend                       ║
echo ║     docker-compose logs -f frontend                      ║
echo ║                                                            ║
echo ║  🌐 Opening browser...                                     ║
echo ║                                                            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Try to open in browser
start http://localhost:4200 >nul 2>&1

echo ✨ Happy coding!
echo.
pause
