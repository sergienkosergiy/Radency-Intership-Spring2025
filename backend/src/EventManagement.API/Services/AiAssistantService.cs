using EventManagement.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace EventManagement.API.Services;

public interface IAiAssistantService
{
    Task<string> AskAsync(string question, Guid userId);
}

public class AiAssistantService : IAiAssistantService
{
    private readonly EventManagementDbContext _db;
    private readonly ILogger<AiAssistantService> _logger;
    private readonly HttpClient _httpClient;
    private readonly string? _apiKey;
    private readonly bool _useAi;

    public AiAssistantService(EventManagementDbContext db, ILogger<AiAssistantService> logger, IConfiguration config, HttpClient httpClient)
    {
        _db = db;
        _logger = logger;
        _httpClient = httpClient;
        _apiKey = config["OpenAI:ApiKey"];
        _useAi = !string.IsNullOrWhiteSpace(_apiKey);
    }

    public async Task<string> AskAsync(string question, Guid userId)
    {
        if (string.IsNullOrWhiteSpace(question))
            return "Пожалуйста, задайте вопрос.";

        try
        {
            // Загрузим события пользователя для контекста
            var userContext = await GetUserEventsContextAsync(userId);

            if (_useAi)
            {
                return await GetAiResponseAsync(question, userContext);
            }
            else
            {
                return GetRuleBasedResponse(question, userContext);
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Ошибка при обработке вопроса ассистента");
            return "Извините, произошла ошибка при обработке вашего вопроса.";
        }
    }

    private async Task<string> GetUserEventsContextAsync(Guid userId)
    {
        var organized = await _db.Events
            .Where(e => e.OrganizerId == userId)
            .Include(e => e.Tags)
            .ToListAsync();

        var participatingIds = await _db.EventParticipants
            .Where(p => p.UserId == userId)
            .Select(p => p.EventId)
            .ToListAsync();

        var participating = await _db.Events
            .Where(e => participatingIds.Contains(e.Id))
            .Include(e => e.Tags)
            .ToListAsync();

        var context = new System.Text.StringBuilder();
        context.AppendLine("Мероприятия, которые я организую:");
        foreach (var e in organized)
        {
            var tags = string.Join(", ", e.Tags.Select(t => t.Name));
            context.AppendLine($"- {e.Title} ({e.DateTime:g}) в {e.Location}. Теги: {tags}");
        }

        context.AppendLine("\nМероприятия, в которых я участвую:");
        foreach (var e in participating)
        {
            var tags = string.Join(", ", e.Tags.Select(t => t.Name));
            context.AppendLine($"- {e.Title} ({e.DateTime:g}) в {e.Location}. Теги: {tags}");
        }

        return context.ToString();
    }

    private async Task<string> GetAiResponseAsync(string question, string userContext)
    {
        try
        {
            var requestBody = new
            {
                model = "gpt-4o-mini",
                messages = new object[]
                {
                    new { role = "system", content = @"Ты помощник приложения для управления мероприятиями. Помогай пользователю с информацией о его мероприятиях.
Будь краток и точен в ответах. Отвечай на русском языке.

Контекст пользователя:
" + userContext },
                    new { role = "user", content = question }
                },
                max_tokens = 500
            };

            var request = new HttpRequestMessage(HttpMethod.Post, "https://api.openai.com/v1/chat/completions");
            request.Headers.Add("Authorization", $"Bearer {_apiKey}");
            request.Content = new StringContent(JsonSerializer.Serialize(requestBody), System.Text.Encoding.UTF8, "application/json");

            var response = await _httpClient.SendAsync(request);
            
            if (!response.IsSuccessStatusCode)
            {
                _logger.LogError($"OpenAI API returned {response.StatusCode}");
                return GetRuleBasedResponse(question, userContext);
            }

            var content = await response.Content.ReadAsStringAsync();
            using (JsonDocument doc = JsonDocument.Parse(content))
            {
                var root = doc.RootElement;
                if (root.TryGetProperty("choices", out var choices) && choices.GetArrayLength() > 0)
                {
                    var choice = choices[0];
                    if (choice.TryGetProperty("message", out var message) && message.TryGetProperty("content", out var text))
                    {
                        return text.GetString() ?? "Ошибка при получении ответа.";
                    }
                }
            }

            return GetRuleBasedResponse(question, userContext);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Ошибка при вызове OpenAI API");
            return GetRuleBasedResponse(question, userContext);
        }
    }

    private string GetRuleBasedResponse(string question, string userContext)
    {
        var lower = question.ToLowerInvariant();

        if (lower.Contains("когда") && lower.Contains("следующее"))
            return "Пожалуйста, проверьте ваш календарь мероприятий для получения информации о следующем событии.";

        if (lower.Contains("сколько") && lower.Contains("участвую"))
            return "Вы можете видеть список всех ваших мероприятий в разделе 'Мои мероприятия'.";

        if (lower.Contains("теги") || lower.Contains("тег"))
            return "Теги помогают организовать и фильтровать мероприятия. Максимум 5 тегов на мероприятие.";

        if (lower.Contains("помощь") || lower.Contains("что ты"))
            return "Я помощник приложения для управления мероприятиями. Я могу помочь вам получить информацию о ваших мероприятиях, тегах и других деталях.";

        return "Я готов помочь вам с информацией о ваших мероприятиях. Попробуйте спросить о времени, месте или тегах.";
    }
}
