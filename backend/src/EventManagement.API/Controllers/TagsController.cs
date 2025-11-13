using EventManagement.Infrastructure.Persistence;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EventManagement.API.Controllers;

[ApiController]
[Route("api/tags")]
public class TagsController : ControllerBase
{
    private readonly EventManagementDbContext _db;
    public TagsController(EventManagementDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var tags = await _db.Tags.OrderBy(t => t.Name).Select(t => t.Name).ToListAsync();
        return Ok(tags);
    }
}
