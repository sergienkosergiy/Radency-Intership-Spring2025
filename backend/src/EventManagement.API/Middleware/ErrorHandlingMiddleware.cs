using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using System;
using Serilog;

namespace EventManagement.API.Middleware
{
    // Lightweight placeholder middleware to satisfy build; preserves original pipeline behavior minimally.
    public class ErrorHandlingMiddleware
    {
        private readonly RequestDelegate _next;
        public ErrorHandlingMiddleware(RequestDelegate next) => _next = next;

        public async Task Invoke(HttpContext context)
        {
            try
            {
                await _next(context);
            }
            catch (Exception ex)
            {
                // Log the exception for debugging and return 500 with message
                try { Log.Error(ex, "Unhandled exception in pipeline"); } catch { /* ignore logging errors */ }
                context.Response.StatusCode = 500;
                await context.Response.WriteAsync("Internal Server Error");
            }
        }
    }
}
