using EventManagement.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace EventManagement.Infrastructure.Persistence;

/// <summary>
/// Database seeder for test data initialization
/// </summary>
public static class DbSeeder
{
    public static async Task SeedAsync(EventManagementDbContext context)
    {
        // Idempotent seeding: insert only missing entities to allow safe re-run

        // Create or update users
        var users = CreateTestUsers();
        foreach (var u in users)
        {
            var exists = await context.Users.AnyAsync(x => x.Email.ToLower() == u.Email.ToLower());
            if (!exists)
            {
                context.Users.Add(u);
            }
        }
        await context.SaveChangesAsync();

        // Ensure tags exist
        var tags = CreateTestTags();
        var persistedTags = new List<Tag>();
        foreach (var t in tags)
        {
            var existing = await context.Tags.FirstOrDefaultAsync(x => x.Name.ToLower() == t.Name.ToLower());
            if (existing is null)
            {
                context.Tags.Add(t);
                persistedTags.Add(t);
            }
            else
            {
                persistedTags.Add(existing);
            }
        }
        await context.SaveChangesAsync();

        // Create events (if not exists) and attach tags
        var events = CreateTestEvents(await context.Users.ToListAsync(), await context.Tags.ToListAsync());
        var persistedEvents = new List<Event>();
        foreach (var ev in events)
        {
            var existsEv = await context.Events.AnyAsync(x => x.Title == ev.Title && x.OrganizerId == ev.OrganizerId);
            if (!existsEv)
            {
                // attach existing tag instances by name
                var finalTags = new List<Tag>();
                foreach (var t in ev.Tags)
                {
                    var tagInst = await context.Tags.FirstOrDefaultAsync(x => x.Name.ToLower() == t.Name.ToLower());
                    if (tagInst != null) finalTags.Add(tagInst);
                }
                ev.Tags = finalTags;
                context.Events.Add(ev);
                persistedEvents.Add(ev);
            }
        }
        await context.SaveChangesAsync();

        // Create participants (avoid duplicates)
        var participants = CreateTestParticipants(await context.Users.ToListAsync(), await context.Events.ToListAsync());
        foreach (var p in participants)
        {
            var existsP = await context.EventParticipants.AnyAsync(x => x.EventId == p.EventId && x.UserId == p.UserId);
            if (!existsP)
            {
                context.EventParticipants.Add(p);
            }
        }
        await context.SaveChangesAsync();
    }

    private static List<User> CreateTestUsers()
    {
        var now = DateTime.UtcNow;
        return new List<User>
        {
            new User
            {
                Id = Guid.Parse("11111111-1111-1111-1111-111111111111"),
                Email = "alice@example.com",
                FullName = "Alice Johnson",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("password1"),
                CreatedAt = now.AddDays(-30)
            },
            new User
            {
                Id = Guid.Parse("22222222-2222-2222-2222-222222222222"),
                Email = "bob@example.com",
                FullName = "Bob Smith",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("password2"),
                CreatedAt = now.AddDays(-25)
            },
            new User
            {
                Id = Guid.Parse("33333333-3333-3333-3333-333333333333"),
                Email = "charlie@example.com",
                FullName = "Charlie Brown",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("password3"),
                CreatedAt = now.AddDays(-20)
            },
            new User
            {
                Id = Guid.Parse("44444444-4444-4444-4444-444444444444"),
                Email = "diana@example.com",
                FullName = "Diana Prince",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("password4"),
                CreatedAt = now.AddDays(-15)
            },
            new User
            {
                Id = Guid.Parse("55555555-5555-5555-5555-555555555555"),
                Email = "eve@example.com",
                FullName = "Eve Wilson",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("password5"),
                CreatedAt = now.AddDays(-10)
            }
        };
    }

    private static List<Tag> CreateTestTags()
    {
        return new List<Tag>
        {
            new Tag { Id = Guid.Parse("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"), Name = "Tech" },
            new Tag { Id = Guid.Parse("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb"), Name = "Art" },
            new Tag { Id = Guid.Parse("cccccccc-cccc-cccc-cccc-cccccccccccc"), Name = "Business" },
            new Tag { Id = Guid.Parse("dddddddd-dddd-dddd-dddd-dddddddddddd"), Name = "Music" },
            new Tag { Id = Guid.Parse("eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee"), Name = "Education" },
            new Tag { Id = Guid.Parse("ffffffff-ffff-ffff-ffff-ffffffffffff"), Name = "Environment" },
            new Tag { Id = Guid.Parse("11111111-1111-2222-3333-111111111111"), Name = "Conference" },
            new Tag { Id = Guid.Parse("22222222-2222-3333-4444-222222222222"), Name = "Workshop" }
        };
    }

    private static List<Event> CreateTestEvents(List<User> users, List<Tag> tags)
    {
        var now = DateTime.UtcNow;
        var alice = users[0];
        var bob = users[1];
        var charlie = users[2];
        var diana = users[3];

        var events = new List<Event>
        {
            // Alice's events
            new Event
            {
                Id = Guid.Parse("f1111111-1111-1111-1111-111111111111"),
                Title = "Web Development Bootcamp",
                Description = "Learn modern web development with React, Angular, and Vue",
                DateTime = now.AddDays(7).AddHours(10),
                Location = "Tech Hub, San Francisco",
                Capacity = 50,
                IsPublic = true,
                OrganizerId = alice.Id,
                CreatedAt = now.AddDays(-5),
                Tags = new List<Tag> { tags[0], tags[6] } // Tech, Conference
            },
            new Event
            {
                Id = Guid.Parse("f2222222-2222-2222-2222-222222222222"),
                Title = "AI & Machine Learning Summit",
                Description = "Explore the latest developments in AI, ML, and Data Science",
                DateTime = now.AddDays(14).AddHours(9),
                Location = "Convention Center, New York",
                Capacity = 100,
                IsPublic = true,
                OrganizerId = alice.Id,
                CreatedAt = now.AddDays(-4),
                Tags = new List<Tag> { tags[0], tags[6] } // Tech, Conference
            },

            // Bob's events
            new Event
            {
                Id = Guid.Parse("f3333333-3333-3333-3333-333333333333"),
                Title = "Digital Marketing Workshop",
                Description = "Master social media, SEO, and content marketing strategies",
                DateTime = now.AddDays(5).AddHours(14),
                Location = "Business District, Boston",
                Capacity = 30,
                IsPublic = true,
                OrganizerId = bob.Id,
                CreatedAt = now.AddDays(-3),
                Tags = new List<Tag> { tags[2], tags[7] } // Business, Workshop
            },
            new Event
            {
                Id = Guid.Parse("f4444444-4444-4444-4444-444444444444"),
                Title = "Startup Networking Event",
                Description = "Connect with entrepreneurs and investors",
                DateTime = now.AddDays(10).AddHours(18),
                Location = "Innovation Hub, Austin",
                Capacity = 80,
                IsPublic = true,
                OrganizerId = bob.Id,
                CreatedAt = now.AddDays(-2),
                Tags = new List<Tag> { tags[2] } // Business
            },

            // Charlie's events
            new Event
            {
                Id = Guid.Parse("f5555555-5555-5555-5555-555555555555"),
                Title = "Jazz Night Live Performance",
                Description = "Experience the soulful sounds of jazz with local musicians",
                DateTime = now.AddDays(3).AddHours(20),
                Location = "Blue Note Jazz Club, Chicago",
                Capacity = 150,
                IsPublic = true,
                OrganizerId = charlie.Id,
                CreatedAt = now.AddDays(-1),
                Tags = new List<Tag> { tags[3] } // Music
            },
            new Event
            {
                Id = Guid.Parse("f6666666-6666-6666-6666-666666666666"),
                Title = "Contemporary Art Exhibition",
                Description = "Discover modern and contemporary art from emerging artists",
                DateTime = now.AddDays(21).AddHours(11),
                Location = "Modern Art Museum, Los Angeles",
                Capacity = 200,
                IsPublic = true,
                OrganizerId = charlie.Id,
                CreatedAt = now.AddDays(-1),
                Tags = new List<Tag> { tags[1], tags[6] } // Art, Conference
            },

            // Diana's events
            new Event
            {
                Id = Guid.Parse("f7777777-7777-7777-7777-777777777777"),
                Title = "Environmental Sustainability Seminar",
                Description = "Learn about sustainable practices and green technology",
                DateTime = now.AddDays(8).AddHours(15),
                Location = "Green Center, Portland",
                Capacity = 40,
                IsPublic = true,
                OrganizerId = diana.Id,
                CreatedAt = now.AddDays(-1),
                Tags = new List<Tag> { tags[5], tags[4] } // Environment, Education
            },
            new Event
            {
                Id = Guid.Parse("f8888888-8888-8888-8888-888888888888"),
                Title = "Python Programming Masterclass",
                Description = "Advanced Python techniques and best practices",
                DateTime = now.AddDays(12).AddHours(10),
                Location = "Code Academy, Seattle",
                Capacity = 35,
                IsPublic = true,
                OrganizerId = diana.Id,
                CreatedAt = now.AddDays(-1),
                Tags = new List<Tag> { tags[0], tags[7] } // Tech, Workshop
            },

            // Private event (only organizer can see)
            new Event
            {
                Id = Guid.Parse("f9999999-9999-9999-9999-999999999999"),
                Title = "Board Meeting - Q4 Planning",
                Description = "Private board meeting for company executives",
                DateTime = now.AddDays(2).AddHours(9),
                Location = "Executive Office, New York",
                Capacity = 10,
                IsPublic = false,
                OrganizerId = alice.Id,
                CreatedAt = now.AddDays(-1),
                Tags = new List<Tag> { tags[2] } // Business
            },

            // Past events
            new Event
            {
                Id = Guid.Parse("fa0a0a0a-0a0a-0a0a-0a0a-0a0a0a0a0a0a"),
                Title = "Data Science Bootcamp (Completed)",
                Description = "Intensive course on data science and analytics",
                DateTime = now.AddDays(-7).AddHours(10),
                Location = "Tech Hub, San Francisco",
                Capacity = 40,
                IsPublic = true,
                OrganizerId = bob.Id,
                CreatedAt = now.AddDays(-20),
                Tags = new List<Tag> { tags[0], tags[4] } // Tech, Education
            },
            new Event
            {
                Id = Guid.Parse("fb0b0b0b-0b0b-0b0b-0b0b-0b0b0b0b0b0b"),
                Title = "Indie Music Festival (Completed)",
                Description = "Weekend festival celebrating independent music artists",
                DateTime = now.AddDays(-5).AddHours(12),
                Location = "Open Air Venue, Nashville",
                Capacity = 500,
                IsPublic = true,
                OrganizerId = charlie.Id,
                CreatedAt = now.AddDays(-15),
                Tags = new List<Tag> { tags[3], tags[1] } // Music, Art
            }
        };

        return events;
    }

    private static List<EventParticipant> CreateTestParticipants(List<User> users, List<Event> events)
    {
        var now = DateTime.UtcNow;
        var alice = users[0];
        var bob = users[1];
        var charlie = users[2];
        var diana = users[3];
        var eve = users[4];

        return new List<EventParticipant>
        {
            // Alice participates in Bob's and Charlie's events
            new EventParticipant
            {
                EventId = events[2].Id, // Digital Marketing Workshop
                UserId = alice.Id,
                JoinedAt = now.AddDays(-2)
            },
            new EventParticipant
            {
                EventId = events[4].Id, // Jazz Night
                UserId = alice.Id,
                JoinedAt = now.AddDays(-1)
            },

            // Bob participates in Alice's and Diana's events
            new EventParticipant
            {
                EventId = events[0].Id, // Web Development Bootcamp
                UserId = bob.Id,
                JoinedAt = now.AddDays(-1)
            },
            new EventParticipant
            {
                EventId = events[7].Id, // Python Masterclass
                UserId = bob.Id,
                JoinedAt = now.AddDays(-1)
            },

            // Charlie participates in Alice's and Diana's events
            new EventParticipant
            {
                EventId = events[1].Id, // AI Summit
                UserId = charlie.Id,
                JoinedAt = now.AddDays(-2)
            },
            new EventParticipant
            {
                EventId = events[7].Id, // Python Masterclass
                UserId = charlie.Id,
                JoinedAt = now.AddDays(-1)
            },

            // Diana participates in Alice's, Bob's, and Charlie's events
            new EventParticipant
            {
                EventId = events[0].Id, // Web Development Bootcamp
                UserId = diana.Id,
                JoinedAt = now.AddDays(-1)
            },
            new EventParticipant
            {
                EventId = events[2].Id, // Digital Marketing Workshop
                UserId = diana.Id,
                JoinedAt = now.AddDays(-1)
            },
            new EventParticipant
            {
                EventId = events[4].Id, // Jazz Night
                UserId = diana.Id,
                JoinedAt = now.AddDays(-1)
            },

            // Eve participates in several public events
            new EventParticipant
            {
                EventId = events[1].Id, // AI Summit
                UserId = eve.Id,
                JoinedAt = now.AddDays(-1)
            },
            new EventParticipant
            {
                EventId = events[5].Id, // Contemporary Art Exhibition
                UserId = eve.Id,
                JoinedAt = now.AddDays(-1)
            },
            new EventParticipant
            {
                EventId = events[6].Id, // Environmental Seminar
                UserId = eve.Id,
                JoinedAt = now.AddDays(-1)
            },

            // Multiple participants for past events
            new EventParticipant
            {
                EventId = events[8].Id, // Data Science Bootcamp
                UserId = alice.Id,
                JoinedAt = now.AddDays(-20)
            },
            new EventParticipant
            {
                EventId = events[8].Id, // Data Science Bootcamp
                UserId = diana.Id,
                JoinedAt = now.AddDays(-20)
            },
            new EventParticipant
            {
                EventId = events[9].Id, // Indie Music Festival
                UserId = alice.Id,
                JoinedAt = now.AddDays(-15)
            },
            new EventParticipant
            {
                EventId = events[9].Id, // Indie Music Festival
                UserId = bob.Id,
                JoinedAt = now.AddDays(-15)
            },
            new EventParticipant
            {
                EventId = events[9].Id, // Indie Music Festival
                UserId = diana.Id,
                JoinedAt = now.AddDays(-15)
            }
        };
    }
}
