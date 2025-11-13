# Build stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Copy csproj files and restore
COPY ./src/EventManagement.API/EventManagement.API.csproj ./src/EventManagement.API/
COPY ./src/EventManagement.Application/EventManagement.Application.csproj ./src/EventManagement.Application/
COPY ./src/EventManagement.Domain/EventManagement.Domain.csproj ./src/EventManagement.Domain/
COPY ./src/EventManagement.Infrastructure/EventManagement.Infrastructure.csproj ./src/EventManagement.Infrastructure/
RUN dotnet restore ./src/EventManagement.API/EventManagement.API.csproj

# Copy source code
COPY ./src ./src

# Build and publish
RUN dotnet publish ./src/EventManagement.API/EventManagement.API.csproj -c Release -o /app/publish /p:UseAppHost=false

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app

# Create non-root user
RUN adduser --disabled-password --gecos "" appuser && chown -R appuser /app
USER appuser

COPY --from=build /app/publish .
EXPOSE 80

# Health check expects /health endpoint
HEALTHCHECK --interval=30s --timeout=10s --retries=3 CMD wget --no-verbose --tries=1 --spider http://localhost/health || exit 1

ENTRYPOINT ["dotnet", "EventManagement.API.dll"]
