using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace EventManagement.Infrastructure.Persistence.Configurations;

public class UserConfiguration : IEntityTypeConfiguration<User>
{
    public void Configure(EntityTypeBuilder<User> builder)
    {
        builder.ToTable("Users");
        builder.HasKey(x => x.Id);
        builder.Property(x => x.Id).ValueGeneratedOnAdd();
        builder.Property(x => x.Email).HasMaxLength(255).IsRequired();
        builder.HasIndex(x => x.Email).IsUnique();
        builder.Property(x => x.PasswordHash).HasMaxLength(255).IsRequired();
        builder.Property(x => x.FullName).HasMaxLength(100).IsRequired();
        builder.Property(x => x.CreatedAt).HasDefaultValueSql("NOW()").IsRequired();
        builder.Property(x => x.UpdatedAt);

        builder.HasMany(x => x.OrganizedEvents)
               .WithOne(e => e.Organizer!)
               .HasForeignKey(e => e.OrganizerId)
               .OnDelete(DeleteBehavior.Cascade);
    }
}

public class EventConfiguration : IEntityTypeConfiguration<Event>
{
    public void Configure(EntityTypeBuilder<Event> builder)
    {
        builder.ToTable("Events");
        builder.HasKey(x => x.Id);
        builder.Property(x => x.Id).ValueGeneratedOnAdd();
        builder.Property(x => x.Title).HasMaxLength(100).IsRequired();
        builder.Property(x => x.Description).HasColumnType("TEXT").IsRequired();
        builder.Property(x => x.DateTime).IsRequired();
        builder.Property(x => x.Location).HasMaxLength(255).IsRequired();
        builder.Property(x => x.Capacity).IsRequired(false);
        builder.Property(x => x.IsPublic).HasDefaultValue(true).IsRequired();
        builder.Property(x => x.CreatedAt).HasDefaultValueSql("NOW()").IsRequired();
        builder.Property(x => x.UpdatedAt);

        builder.HasIndex(x => x.DateTime);
        builder.HasIndex(x => x.OrganizerId);
        builder.HasIndex(x => x.IsPublic);
        builder.HasIndex(x => x.Location);
    }
}

public class EventParticipantConfiguration : IEntityTypeConfiguration<EventParticipant>
{
    public void Configure(EntityTypeBuilder<EventParticipant> builder)
    {
        builder.ToTable("EventParticipants");
        builder.HasKey(x => new { x.EventId, x.UserId });
        builder.Property(x => x.JoinedAt).HasDefaultValueSql("NOW()").IsRequired();

        builder.HasOne(x => x.Event)
               .WithMany(e => e.Participants)
               .HasForeignKey(x => x.EventId)
               .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(x => x.User)
               .WithMany(u => u.Participations)
               .HasForeignKey(x => x.UserId)
               .OnDelete(DeleteBehavior.Cascade);

        builder.HasIndex(x => x.EventId);
        builder.HasIndex(x => x.UserId);
    }
}
