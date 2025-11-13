using EventManagement.API.Services;
using EventManagement.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace EventManagement.API.Controllers;

[ApiController]
[Route("api/assistant")]
public class AssistantController : ControllerBase
{
    private readonly IAiAssistantService _aiService;

    public record AssistantRequest(string Question);
    public record AssistantResponse(string Answer);

    public AssistantController(IAiAssistantService aiService)
    {
        _aiService = aiService;
    }

    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Ask(AssistantRequest req)
    {
        var q = (req.Question ?? string.Empty).Trim();
        if (string.IsNullOrWhiteSpace(q)) 
            return BadRequest(new AssistantResponse("Пожалуйста, задайте вопрос."));

        var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        
        var answer = await _aiService.AskAsync(q, userId);
        return Ok(new AssistantResponse(answer));
    }
}
