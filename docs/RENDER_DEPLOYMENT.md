# Render.com Deployment Guide

This guide explains how to deploy the Event Management application (backend + frontend) to **Render.com** using Docker and managed services.

## Overview

- **Backend**: ASP.NET Core 8 API deployed as a Docker service
- **Frontend**: Angular 17 compiled and served via Nginx
- **Database**: PostgreSQL managed service on Render
- **Configuration**: Environment variables injected by Render

## Prerequisites

1. A **GitHub** repository with this code pushed.
2. A **Render.com** account (free tier supports small projects).
3. Docker images built and ready to push (or built on Render during deploy).

## Step-by-Step Deployment

### 1. Connect Your GitHub Repository to Render

1. Go to [render.com](https://render.com) and sign in.
2. Click **New +** → **Blueprint** (or use Dashboard to manually create services).
3. Connect your GitHub account and select the repository.

### 2. Create a Managed PostgreSQL Database

1. In Render Dashboard, click **New +** → **PostgreSQL**.
2. Configure:
   - **Name**: `eventmanagement-db`
   - **Database**: `eventmanagement`
   - **Username**: `admin`
   - **Region**: Choose your closest region
   - **Plan**: Free tier or paid, as needed
3. Click **Create Database**.
4. Copy the **Internal Database URL** (for backend to connect via private network).

### 3. Deploy Backend Service

#### Option A: Using `render.yaml` (Blueprint)

If you use a `render.yaml` file in the repo root:

```yaml
services:
  - type: web
    name: event-management-backend
    env: docker
    dockerfilePath: ./backend/Dockerfile
    region: oregon
    plan: free
    healthCheckPath: /health
    envVars:
      - key: ASPNETCORE_ENVIRONMENT
        value: Production
      - key: ASPNETCORE_URLS
        value: http://+:3000
      - key: JWT_SECRET
        scope: RUN_TIME
        # Set this in Render environment
      - key: DATABASE_URL
        scope: RUN_TIME
        # Will be injected from Postgres service
```

#### Option B: Manual Setup

1. Click **New +** → **Web Service**.
2. Select "Connect a repository" and choose this repo.
3. Configure:
   - **Name**: `event-management-backend`
   - **Environment**: `Docker`
   - **Dockerfile path**: `./backend/Dockerfile`
   - **Build & Deploy**: Enable auto-deploy on push
   - **Region**: Same as database
   - **Plan**: Free or paid
4. Under **Environment**, add:

| Key | Value | Notes |
|-----|-------|-------|
| `ASPNETCORE_ENVIRONMENT` | `Production` | |
| `ConnectionStrings__DefaultConnection` | `[Internal DB URL]` | From PostgreSQL service |
| `JWT__Secret` | `[secure 32+ char string]` | Generate a strong secret |
| `JWT__Issuer` | `event-management-api` | |
| `JWT__Audience` | `event-management-app` | |
| `OpenAI__ApiKey` | `[your OpenAI key]` | Optional, for AI Assistant |
| `OpenAI__BaseUrl` | `https://api.openai.com/v1` | Optional |
| `PORT` | *(auto, leave empty)* | Render injects PORT automatically |

5. Click **Create Web Service**.

### 4. Deploy Frontend Service

1. Click **New +** → **Web Service**.
2. Configure:
   - **Name**: `event-management-frontend`
   - **Environment**: `Docker`
   - **Dockerfile path**: `./frontend/Dockerfile`
   - **Build & Deploy**: Enable auto-deploy on push
   - **Region**: Same region as backend
   - **Plan**: Free or paid
3. Under **Environment**, add:

| Key | Value |
|-----|-------|
| `ANGULAR_API_URL` | `https://[backend-service-name].onrender.com/api` |
| `PORT` | *(auto)* |

4. Click **Create Web Service**.

### 5. Verify Deployment

Once services start (may take 5–10 minutes):

1. **Backend Health Check**:
   ```bash
   curl https://[backend-name].onrender.com/health
   ```
   Expected: HTTP 200

2. **API Swagger**:
   ```
   https://[backend-name].onrender.com/swagger
   ```

3. **Frontend**:
   ```
   https://[frontend-name].onrender.com
   ```

## Environment Variables Reference

### Backend (ASP.NET Core)

- `ASPNETCORE_ENVIRONMENT`: Set to `Production`
- `ASPNETCORE_URLS`: *(optional; PORT is auto-set by Render)*
- `ConnectionStrings__DefaultConnection`: PostgreSQL connection string
- `JWT__Secret`: JWT signing key (min 32 characters)
- `JWT__Issuer`: JWT issuer claim
- `JWT__Audience`: JWT audience claim
- `OpenAI__ApiKey`: *(optional)* OpenAI API key for AI Assistant
- `OpenAI__BaseUrl`: *(optional)* OpenAI endpoint (default: `https://api.openai.com/v1`)

### Frontend (Angular / Nginx)

- `ANGULAR_API_URL`: Backend API base URL for frontend requests
- `PORT`: *(auto-set by Render)*

## Troubleshooting

### Backend fails to start

- Check **Logs** in Render dashboard.
- Verify `ConnectionStrings__DefaultConnection` is correct and database is reachable.
- Ensure `JWT__Secret` is >= 32 characters.

### Frontend can't reach backend API

- Update `ANGULAR_API_URL` to match your backend service URL.
- Check CORS configuration in backend `Program.cs` (currently allows all origins in development).

### Database connection errors

- Verify the **Internal Database URL** is copied correctly.
- Ensure backend and database are in the same region or Render private network.

### Migrations not running

- Backend auto-runs `DbSeeder.SeedAsync()` on startup.
- If migrations fail, check logs and manually SSH into backend container to debug.

## Manual Database Seeding (if needed)

If the automatic seeder doesn't run:

1. SSH into the backend container (via Render dashboard).
2. Run:
   ```bash
   cd /app
   dotnet ef database update --project EventManagement.Infrastructure
   ```

## Scaling & Performance Notes

- **Free tier**: Suitable for development/demo. Limited CPU & memory.
- **Paid plans**: Recommended for production workloads.
- **Database backups**: Enable in PostgreSQL service settings.
- **Auto-deploy**: Enabled by default; disable if you prefer manual deploys.

## Additional Resources

- [Render Docs](https://render.com/docs)
- [Docker on Render](https://render.com/docs/docker)
- [PostgreSQL on Render](https://render.com/docs/databases)
- [Blueprint Spec](https://render.com/docs/blueprint-spec)

---

**Next Steps**: Push your repository and link it to Render. Services will build and deploy automatically.
