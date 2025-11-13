using Microsoft.EntityFrameworkCore;

namespace EventManagement.Infrastructure.Persistence;

public class EventManagementDbContext : DbContext
{
    public EventManagementDbContext(DbContextOptions<EventManagementDbContext> options) : base(options) { }

    // DbSets skeleton
    public DbSet<User> Users => Set<User>();
    public DbSet<Event> Events => Set<Event>();
    public DbSet<Tag> Tags => Set<Tag>();
    public DbSet<EventParticipant> EventParticipants => Set<EventParticipant>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(EventManagementDbContext).Assembly);
        base.OnModelCreating(modelBuilder);
    }
}

// Minimal domain entities for scaffolding
public class User
{
    public Guid Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }

    public ICollection<Event> OrganizedEvents { get; set; } = new List<Event>();
    public ICollection<EventParticipant> Participations { get; set; } = new List<EventParticipant>();
}

public class Event
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public DateTime DateTime { get; set; }
    public string Location { get; set; } = string.Empty;
    public int? Capacity { get; set; }
    public bool IsPublic { get; set; } = true;
    public Guid OrganizerId { get; set; }
    public User? Organizer { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime? UpdatedAt { get; set; }

    public ICollection<EventParticipant> Participants { get; set; } = new List<EventParticipant>();
    // Many-to-many: Event <-> Tag
    public ICollection<Tag> Tags { get; set; } = new List<Tag>();
}

public class Tag
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;

    // Events associated with this tag
    public ICollection<Event> Events { get; set; } = new List<Event>();
}

public class EventParticipant
{
    public Guid EventId { get; set; }
    public Event? Event { get; set; }
    public Guid UserId { get; set; }
    public User? User { get; set; }
    public DateTime JoinedAt { get; set; }
}
