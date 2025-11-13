using EventManagement.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace EventManagement.API.Controllers;

public record CreateEventDto(string Title, string Description, DateTime DateTime, string Location, int? Capacity, bool IsPublic, IEnumerable<string>? Tags);
public record UpdateEventDto(string Title, string Description, DateTime DateTime, string Location, int? Capacity, bool IsPublic, IEnumerable<string>? Tags);

public record EventDto(Guid Id, string Title, string Description, DateTime DateTime, string Location, int? Capacity, bool IsPublic, Guid OrganizerId, int ParticipantCount, IEnumerable<string> Tags);

[ApiController]
[Route("api/events")]
public class EventsController : ControllerBase
{
    private readonly EventManagementDbContext _db;

    public EventsController(EventManagementDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<EventDto>>> GetPublic([FromQuery] string[]? tags)
    {
        var q = _db.Events.Where(e => e.IsPublic).AsQueryable();
        if (tags != null && tags.Length > 0)
        {
            var lowered = tags.Select(t => t.ToLower()).ToArray();
            q = q.Where(e => e.Tags.Any(t => lowered.Contains(t.Name.ToLower())));
        }
        // Load related collections and project to DTOs in memory because the
        // previous projection with subqueries wasn't translatable by EF Core.
        var entities = await q.Include(e => e.Participants).Include(e => e.Tags)
                              .OrderBy(e => e.DateTime)
                              .ToListAsync();

        var list = entities.Select(e => new EventDto(
            e.Id,
            e.Title,
            e.Description,
            e.DateTime,
            e.Location,
            e.Capacity,
            e.IsPublic,
            e.OrganizerId,
            e.Participants.Count,
            e.Tags.Select(t => t.Name)
        ));

        return Ok(list);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<EventDto>> GetById(Guid id)
    {
    var e = await _db.Events.Include(x => x.Participants).Include(x => x.Tags).FirstOrDefaultAsync(x => x.Id == id);
        if (e is null) return NotFound();
    return Ok(new EventDto(e.Id, e.Title, e.Description, e.DateTime, e.Location, e.Capacity, e.IsPublic, e.OrganizerId, e.Participants.Count, e.Tags.Select(t => t.Name)));
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<EventDto>> Create(CreateEventDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Title) || string.IsNullOrWhiteSpace(dto.Location))
            return BadRequest("Title and Location are required");
        if (dto.DateTime <= DateTime.UtcNow)
            return BadRequest("Event must be in the future");
        if (dto.Capacity.HasValue && dto.Capacity <= 0)
            return BadRequest("Capacity must be > 0");

        var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        if (dto.Tags != null && dto.Tags.Count() > 5) return BadRequest("Maximum 5 tags allowed");

        var entity = new Event
        {
            Title = dto.Title,
            Description = dto.Description,
            DateTime = dto.DateTime,
            Location = dto.Location,
            Capacity = dto.Capacity,
            IsPublic = dto.IsPublic,
            OrganizerId = userId,
            CreatedAt = DateTime.UtcNow
        };

        // handle tags: case-insensitive uniqueness
        if (dto.Tags != null)
        {
            var tagNames = dto.Tags.Where(t => !string.IsNullOrWhiteSpace(t)).Select(t => t.Trim()).Distinct(StringComparer.OrdinalIgnoreCase).ToList();
            foreach (var tn in tagNames)
            {
                var existing = await _db.Tags.FirstOrDefaultAsync(x => x.Name.ToLower() == tn.ToLower());
                if (existing is null)
                {
                    existing = new Tag { Id = Guid.NewGuid(), Name = tn };
                    _db.Tags.Add(existing);
                }
                entity.Tags.Add(existing);
            }
        }

        _db.Events.Add(entity);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = entity.Id }, new EventDto(entity.Id, entity.Title, entity.Description, entity.DateTime, entity.Location, entity.Capacity, entity.IsPublic, entity.OrganizerId, 0, entity.Tags.Select(t => t.Name)));
    }

    [Authorize]
    [HttpPatch("{id:guid}")]
    public async Task<ActionResult<EventDto>> Update(Guid id, UpdateEventDto dto)
    {
        var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var e = await _db.Events.FirstOrDefaultAsync(x => x.Id == id);
        if (e is null) return NotFound();
        if (e.OrganizerId != userId) return Forbid();

        if (string.IsNullOrWhiteSpace(dto.Title) || string.IsNullOrWhiteSpace(dto.Location))
            return BadRequest("Title and Location are required");
        if (dto.DateTime <= DateTime.UtcNow)
            return BadRequest("Event must be in the future");
        if (dto.Capacity.HasValue && dto.Capacity <= 0)
            return BadRequest("Capacity must be > 0");

        e.Title = dto.Title;
        e.Description = dto.Description;
        e.DateTime = dto.DateTime;
        e.Location = dto.Location;
        e.Capacity = dto.Capacity;
        e.IsPublic = dto.IsPublic;
        e.UpdatedAt = DateTime.UtcNow;
        // update tags (organizer only)
        if (dto.Tags != null)
        {
            if (dto.Tags.Count() > 5) return BadRequest("Maximum 5 tags allowed");
            e.Tags.Clear();
            var tagNames = dto.Tags.Where(t => !string.IsNullOrWhiteSpace(t)).Select(t => t.Trim()).Distinct(StringComparer.OrdinalIgnoreCase).ToList();
            foreach (var tn in tagNames)
            {
                var existing = await _db.Tags.FirstOrDefaultAsync(x => x.Name.ToLower() == tn.ToLower());
                if (existing is null)
                {
                    existing = new Tag { Id = Guid.NewGuid(), Name = tn };
                    _db.Tags.Add(existing);
                }
                e.Tags.Add(existing);
            }
        }

        await _db.SaveChangesAsync();

        var count = await _db.EventParticipants.CountAsync(p => p.EventId == e.Id);
        return Ok(new EventDto(e.Id, e.Title, e.Description, e.DateTime, e.Location, e.Capacity, e.IsPublic, e.OrganizerId, count, e.Tags.Select(t => t.Name)));
    }

    [Authorize]
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var e = await _db.Events.FirstOrDefaultAsync(x => x.Id == id);
        if (e is null) return NotFound();
        if (e.OrganizerId != userId) return Forbid();
        _db.Events.Remove(e);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    [Authorize]
    [HttpPost("{id:guid}/join")]
    public async Task<IActionResult> Join(Guid id)
    {
        var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var e = await _db.Events.Include(x => x.Participants).FirstOrDefaultAsync(x => x.Id == id);
        if (e is null) return NotFound();
        var count = e.Participants.Count;
        if (e.Capacity.HasValue && count >= e.Capacity.Value)
            return BadRequest("Event is full");
        var exists = await _db.EventParticipants.AnyAsync(p => p.EventId == id && p.UserId == userId);
        if (exists) return BadRequest("Already joined");
        _db.EventParticipants.Add(new EventParticipant { EventId = id, UserId = userId, JoinedAt = DateTime.UtcNow });
        await _db.SaveChangesAsync();
        return Ok(new { message = "Joined" });
    }

    [Authorize]
    [HttpPost("{id:guid}/leave")]
    public async Task<IActionResult> Leave(Guid id)
    {
        var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var p = await _db.EventParticipants.FirstOrDefaultAsync(x => x.EventId == id && x.UserId == userId);
        if (p is null) return NotFound();
        _db.EventParticipants.Remove(p);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Left" });
    }
}
