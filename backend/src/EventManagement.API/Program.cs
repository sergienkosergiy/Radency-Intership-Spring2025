using System.Text;
using EventManagement.API.Controllers;
using EventManagement.API.Services;
using EventManagement.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Serilog;
using FluentValidation;
using FluentValidation.AspNetCore;
using EventManagement.API.Validators;
using EventManagement.API.Middleware;

var builder = WebApplication.CreateBuilder(args);

// Prefer Render's PORT env var (Render injects PORT), then ASPNETCORE_URLS,
// and finally fall back to listening on all interfaces port 80.
var port = Environment.GetEnvironmentVariable("PORT");
var urls = !string.IsNullOrEmpty(port)
    ? $"http://+:{port}"
    : Environment.GetEnvironmentVariable("ASPNETCORE_URLS") ?? "http://+:80";
builder.WebHost.UseUrls(urls);

// Serilog
builder.Host.UseSerilog((ctx, lc) => lc
    .ReadFrom.Configuration(ctx.Configuration)
    .Enrich.FromLogContext()
    .WriteTo.Console());

// Controllers
builder.Services.AddControllers();

// FluentValidation
builder.Services.AddFluentValidationAutoValidation();
builder.Services.AddValidatorsFromAssemblyContaining<EventManagement.API.Validators.RegisterDtoValidator>();

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Options
builder.Services.Configure<JwtOptions>(builder.Configuration.GetSection("JWT"));

// DbContext
builder.Services.AddDbContext<EventManagementDbContext>(options =>
{
    var cs = builder.Configuration.GetConnectionString("DefaultConnection")
             ?? "Host=localhost;Database=eventmanagement;Username=admin;Password=admin";
    options.UseNpgsql(cs);
});

// Auth: JWT
var jwtSecret = builder.Configuration["JWT:Secret"] ?? "your_super_secure_jwt_secret_key_minimum_32_chars_long";
var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecret));
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = key,
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidIssuer = builder.Configuration["JWT:Issuer"],
            ValidAudience = builder.Configuration["JWT:Audience"],
            ValidateLifetime = true,
            ClockSkew = TimeSpan.Zero
        };
    });

// CORS
builder.Services.AddCors(opt =>
{
    opt.AddPolicy("frontend", p => p
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials()
        .SetIsOriginAllowed(_ => true));
});

// HttpClient for OpenAI
builder.Services.AddHttpClient();

// AI Assistant Service
builder.Services.AddScoped<IAiAssistantService, AiAssistantService>();

// Health checks
builder.Services.AddHealthChecks();

var app = builder.Build();

// Configure Swagger
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Event Management API V1");
        c.RoutePrefix = "swagger";
    });
}

// Auto-migrate DB on startup and seed test data
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<EventManagementDbContext>();
    
    try
    {
        // Apply migrations
        await db.Database.MigrateAsync();
        
        // Seed comprehensive test data
        await DbSeeder.SeedAsync(db);
        
        Log.Information("Database initialized and seeded successfully");
    }
    catch (Exception ex)
    {
        Log.Error(ex, "Error during database initialization and seeding");
    }
}

app.UseSerilogRequestLogging();

// Global error handling
app.UseMiddleware<ErrorHandlingMiddleware>();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Enable CORS first
app.UseCors("frontend");

// Authentication
app.UseAuthentication();
app.UseAuthorization();

// Health check endpoint
app.MapHealthChecks("/health");

// Controllers
app.MapControllers();

// Configure global error handling for development
if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
}

app.Run();

public partial class Program { }
