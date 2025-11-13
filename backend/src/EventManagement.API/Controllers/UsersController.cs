using System.Security.Claims;
using EventManagement.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EventManagement.API.Controllers;

[ApiController]
[Route("api/users/me")] 
public class UsersController : ControllerBase
{
    private readonly EventManagementDbContext _db;
    public UsersController(EventManagementDbContext db) => _db = db;

    [Authorize]
    [HttpGet("events")]
    public async Task<IActionResult> MyEvents([FromQuery] int? month, [FromQuery] int? year)
    {
        var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var q = _db.Events
            .Where(e => e.OrganizerId == userId || _db.EventParticipants.Any(p => p.EventId == e.Id && p.UserId == userId));

        if (month.HasValue && year.HasValue)
        {
            q = q.Where(e => e.DateTime.Month == month && e.DateTime.Year == year);
        }

        var list = await q.Select(e => new {
            e.Id,
            e.Title,
            e.DateTime
        }).OrderBy(e => e.DateTime).ToListAsync();

        return Ok(list);
    }
}
