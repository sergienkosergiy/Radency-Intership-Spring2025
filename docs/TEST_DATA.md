# Test Data Documentation

## Overview
The database is automatically seeded with comprehensive test data on application startup. This data includes users, events, tags, and participants to enable full testing of the application.

## Test Users (5 users)

| ID | Email | Name | Role |
|---|---|---|---|
| 11111111-1111-1111-1111-111111111111 | alice@example.com | Alice Johnson | Organizer & Participant |
| 22222222-2222-2222-2222-222222222222 | bob@example.com | Bob Smith | Organizer & Participant |
| 33333333-3333-3333-3333-333333333333 | charlie@example.com | Charlie Brown | Organizer & Participant |
| 44444444-4444-4444-4444-444444444444 | diana@example.com | Diana Prince | Organizer & Participant |
| 55555555-5555-5555-5555-555555555555 | eve@example.com | Eve Wilson | Participant |

**Note:** Password hashes are placeholder values. In real app, proper BCrypt hashing is recommended.

---

## Test Tags (8 tags)

| ID | Name | Category |
|---|---|---|
| aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa | Tech | Technology |
| bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb | Art | Creative |
| cccccccc-cccc-cccc-cccc-cccccccccccc | Business | Professional |
| dddddddd-dddd-dddd-dddd-dddddddddddd | Music | Entertainment |
| eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee | Education | Learning |
| ffffffff-ffff-ffff-ffff-ffffffffffff | Environment | Social |
| 11111111-1111-2222-3333-111111111111 | Conference | Event Type |
| 22222222-2222-3333-4444-222222222222 | Workshop | Event Type |

---

## Test Events (10 events)

### Upcoming Events (within 3 weeks)

#### 1. Web Development Bootcamp
- **ID:** f1111111-1111-1111-1111-111111111111
- **Organizer:** Alice Johnson
- **DateTime:** +7 days at 10:00 AM
- **Location:** Tech Hub, San Francisco
- **Capacity:** 50
- **Public:** Yes
- **Tags:** Tech, Conference
- **Participants:** Bob, Diana
- **Description:** Learn modern web development with React, Angular, and Vue

#### 2. AI & Machine Learning Summit
- **ID:** f2222222-2222-2222-2222-222222222222
- **Organizer:** Alice Johnson
- **DateTime:** +14 days at 9:00 AM
- **Location:** Convention Center, New York
- **Capacity:** 100
- **Public:** Yes
- **Tags:** Tech, Conference
- **Participants:** Charlie, Eve
- **Description:** Explore the latest developments in AI, ML, and Data Science

#### 3. Digital Marketing Workshop
- **ID:** f3333333-3333-3333-3333-333333333333
- **Organizer:** Bob Smith
- **DateTime:** +5 days at 2:00 PM
- **Location:** Business District, Boston
- **Capacity:** 30
- **Public:** Yes
- **Tags:** Business, Workshop
- **Participants:** Alice, Diana
- **Description:** Master social media, SEO, and content marketing strategies

#### 4. Startup Networking Event
- **ID:** f4444444-4444-4444-4444-444444444444
- **Organizer:** Bob Smith
- **DateTime:** +10 days at 6:00 PM
- **Location:** Innovation Hub, Austin
- **Capacity:** 80
- **Public:** Yes
- **Tags:** Business
- **Participants:** None yet
- **Description:** Connect with entrepreneurs and investors

#### 5. Jazz Night Live Performance
- **ID:** f5555555-5555-5555-5555-555555555555
- **Organizer:** Charlie Brown
- **DateTime:** +3 days at 8:00 PM
- **Location:** Blue Note Jazz Club, Chicago
- **Capacity:** 150
- **Public:** Yes
- **Tags:** Music
- **Participants:** Alice, Diana
- **Description:** Experience the soulful sounds of jazz with local musicians

#### 6. Contemporary Art Exhibition
- **ID:** f6666666-6666-6666-6666-666666666666
- **Organizer:** Charlie Brown
- **DateTime:** +21 days at 11:00 AM
- **Location:** Modern Art Museum, Los Angeles
- **Capacity:** 200
- **Public:** Yes
- **Tags:** Art, Conference
- **Participants:** Eve
- **Description:** Discover modern and contemporary art from emerging artists

#### 7. Environmental Sustainability Seminar
- **ID:** f7777777-7777-7777-7777-777777777777
- **Organizer:** Diana Prince
- **DateTime:** +8 days at 3:00 PM
- **Location:** Green Center, Portland
- **Capacity:** 40
- **Public:** Yes
- **Tags:** Environment, Education
- **Participants:** Eve
- **Description:** Learn about sustainable practices and green technology

#### 8. Python Programming Masterclass
- **ID:** f8888888-8888-8888-8888-888888888888
- **Organizer:** Diana Prince
- **DateTime:** +12 days at 10:00 AM
- **Location:** Code Academy, Seattle
- **Capacity:** 35
- **Public:** Yes
- **Tags:** Tech, Workshop
- **Participants:** Bob, Charlie
- **Description:** Advanced Python techniques and best practices

### Special Events

#### 9. Board Meeting - Q4 Planning (PRIVATE)
- **ID:** f9999999-9999-9999-9999-999999999999
- **Organizer:** Alice Johnson
- **DateTime:** +2 days at 9:00 AM
- **Location:** Executive Office, New York
- **Capacity:** 10
- **Public:** No (Private - only organizer can see)
- **Tags:** Business
- **Participants:** None
- **Description:** Private board meeting for company executives

### Past Events (Completed)

#### 10. Data Science Bootcamp
- **ID:** fa0a0a0a-0a0a-0a0a-0a0a-0a0a0a0a0a0a
- **Organizer:** Bob Smith
- **DateTime:** -7 days at 10:00 AM
- **Location:** Tech Hub, San Francisco
- **Capacity:** 40
- **Public:** Yes
- **Tags:** Tech, Education
- **Participants:** Alice, Diana
- **Description:** Intensive course on data science and analytics

#### 11. Indie Music Festival
- **ID:** fb0b0b0b-0b0b-0b0b-0b0b-0b0b0b0b0b0b
- **Organizer:** Charlie Brown
- **DateTime:** -5 days at 12:00 PM
- **Location:** Open Air Venue, Nashville
- **Capacity:** 500
- **Public:** Yes
- **Tags:** Music, Art
- **Participants:** Alice, Bob, Diana
- **Description:** Weekend festival celebrating independent music artists

---

## Test Relationships

### Alice's Participation
- **Organizes:** Web Development Bootcamp, AI Summit, Board Meeting (private)
- **Attends:** Digital Marketing Workshop, Jazz Night, Data Science Bootcamp, Indie Music Festival

### Bob's Participation
- **Organizes:** Digital Marketing Workshop, Startup Networking Event, Data Science Bootcamp
- **Attends:** Web Development Bootcamp, Python Masterclass, Indie Music Festival

### Charlie's Participation
- **Organizes:** Jazz Night, Contemporary Art Exhibition, Indie Music Festival
- **Attends:** AI Summit, Python Masterclass

### Diana's Participation
- **Organizes:** Environmental Sustainability Seminar, Python Masterclass
- **Attends:** Web Development Bootcamp, Digital Marketing Workshop, Jazz Night, Data Science Bootcamp, Indie Music Festival

### Eve's Participation
- **Organizes:** (None)
- **Attends:** AI Summit, Contemporary Art Exhibition, Environmental Sustainability Seminar

---

## Testing Scenarios

### 1. Event Filtering by Tags
- Filter by **"Tech"** → Should show 5 events
- Filter by **"Business"** → Should show 3 events
- Filter by **"Tech, Education"** → Should show 2 events

### 2. User Event Management
- **Alice's Events:** 3 organized + 4 participated = 7 total visible
- **Bob's Events:** 3 organized + 3 participated = 6 total
- **Charlie's Events:** 3 organized + 2 participated = 5 total
- **Diana's Events:** 2 organized + 5 participated = 7 total
- **Eve's Events:** 0 organized + 3 participated = 3 total

### 3. AI Assistant Scenarios
- "What events do I organize?" → Lists Alice's/Bob's/Charlie's/Diana's organized events
- "When is my next event?" → Shows earliest upcoming event for logged-in user
- "Show me tech events" → Filters events with Tech tag
- "List my past events" → Shows completed events user attended

### 4. Privacy Testing
- **Private Event** (Board Meeting): Only Alice can see it
- Other users cannot view in their event lists
- Try accessing via API with different user IDs

---

## Database Cleanup

To reset the database and reseed with fresh test data:

```bash
# Using Entity Framework
dotnet ef database drop -f
dotnet ef database update

# Or via SQL (if connected directly)
DROP DATABASE eventmanagement;
CREATE DATABASE eventmanagement;
```

The seeder automatically runs on app startup if the database is empty (no users exist).

---

## Modifying Test Data

To customize test data, edit `/backend/src/EventManagement.Infrastructure/Persistence/DbSeeder.cs`:

1. Modify `CreateTestUsers()` method for user data
2. Modify `CreateTestTags()` method for available tags
3. Modify `CreateTestEvents()` method for event details
4. Modify `CreateTestParticipants()` method for participation relationships

After changes, either:
- Delete the database and restart the app
- Or manually run migrations and seeding

---

## Sample Query for Manual Testing

```sql
-- Get all events with their tags
SELECT e.title, STRING_AGG(t.name, ', ') as tags, e.is_public
FROM events e
LEFT JOIN event_tag et ON e.id = et.events_id
LEFT JOIN tags t ON et.tags_id = t.id
GROUP BY e.id, e.title, e.is_public
ORDER BY e.date_time;

-- Get events by tag
SELECT DISTINCT e.title, e.date_time, u.full_name as organizer
FROM events e
JOIN users u ON e.organizer_id = u.id
JOIN event_tag et ON e.id = et.events_id
JOIN tags t ON et.tags_id = t.id
WHERE t.name = 'Tech'
ORDER BY e.date_time;

-- Get user's upcoming events
SELECT e.title, e.date_time, e.location
FROM events e
JOIN event_participants ep ON e.id = ep.event_id
JOIN users u ON ep.user_id = u.id
WHERE u.email = 'alice@example.com' AND e.date_time > NOW()
ORDER BY e.date_time;
```
