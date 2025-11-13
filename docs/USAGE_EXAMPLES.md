# Stage #2 Features - Usage Examples

## 🏷️ Using the Tagging System

### 1. Create an Event with Tags

**Frontend**: Navigate to "Create Event" form

```typescript
// Fill the form
Title: "Tech Conference 2025"
Description: "Annual technology conference"
DateTime: 2025-12-15
Location: "Convention Center"
Capacity: 500
IsPublic: true

// Select tags (multi-select, max 5)
Selected Tags: ["Tech", "Business", "Community"]
```

**Backend**: POST /api/events
```json
{
  "title": "Tech Conference 2025",
  "description": "Annual technology conference",
  "dateTime": "2025-12-15T09:00:00Z",
  "location": "Convention Center",
  "capacity": 500,
  "isPublic": true,
  "tags": ["Tech", "Business", "Community"]
}
```

**Response**:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Tech Conference 2025",
  "tags": [
    {"id": "uuid1", "name": "Tech"},
    {"id": "uuid2", "name": "Business"},
    {"id": "uuid3", "name": "Community"}
  ],
  "organizerId": "user-uuid",
  "participantCount": 0
}
```

### 2. Edit Event Tags

**Frontend**: Open event details, click "Edit"

**Backend**: PUT /api/events/{id}
```json
{
  "tags": ["Tech", "AI", "Machine Learning"]
}
```

### 3. Filter Events by Tags

**Frontend**: 
1. Go to "Events" page
2. Click "Filter by tags" multi-select
3. Choose: "Tech", "Art"
4. Results update automatically

**Backend**: GET /api/events?tags=Tech,Art
```json
{
  "events": [
    {
      "id": "event1",
      "title": "Tech Meetup",
      "tags": ["Tech", "Community"]
    },
    {
      "id": "event2",
      "title": "Digital Art Workshop",
      "tags": ["Art", "Education"]
    }
  ]
}
```

### 4. View Tags in Different Contexts

**Events List**:
```
┌─────────────────────────────────────┐
│ Tech Conference 2025                │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ By: John Organizer                  │
│ Date: Dec 15, 2025                  │
│ Tags: [Tech] [Business] [Community] │ ← Blue chips
│ 45 participants                     │
└─────────────────────────────────────┘
```

**Event Details**:
```
┌─────────────────────────────────────┐
│ Tech Conference 2025                │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Description: Annual technology...   │
│ Location: Convention Center         │
│ Capacity: 500 / 45 attending       │
│                                     │
│ Tags: [Tech] [Business] [Community] │ ← Gray chips
│                                     │
│ Participants:                       │
│ - Alice (Organizer)                 │
│ - Bob                               │
└─────────────────────────────────────┘
```

**My Events Calendar**:
```
Mon  Tue  Wed  Thu  Fri  Sat  Sun
                         12
                    ┌─────────┐
                    │Conference│ ← Colored by first tag (Tech=Blue)
                    └─────────┘
```

---

## 🤖 Using the AI Assistant

### Example 1: Ask About Next Event

**User Question**:
```
Когда мое следующее мероприятие?
(When is my next event?)
```

**Assistant Response** (with OpenAI):
```
Ваше следующее мероприятие - "Tech Meetup" 
запланировано на 20 ноября в 18:00 в Room 2.
На него уже зарегистрировано 12 участников.
(Your next event is "Tech Meetup" 
scheduled for Nov 20 at 18:00 in Room 2.
12 participants are already registered.)
```

**Fallback Response** (without API key):
```
Вы можете найти информацию о следующем мероприятии 
в разделе "Мои события" календаря.
(You can find information about your next event 
in the "My Events" calendar section.)
```

### Example 2: Ask How Many Events Organized

**User Question**:
```
Сколько мероприятий я организую?
(How many events do I organize?)
```

**Assistant Response** (with OpenAI):
```
Вы организуете 7 мероприятий:
1. Tech Conference 2025 (45 participants)
2. Design Workshop (12 participants)
3. Networking Event (28 participants)
... и еще 4

(You organize 7 events:
1. Tech Conference 2025 (45 participants)
2. Design Workshop (12 participants)
3. Networking Event (28 participants)
... and 4 more)
```

**Fallback Response** (without API key):
```
Информация о ваших организованных мероприятиях 
доступна в разделе "Мои события".
(Information about your organized events 
is available in the "My Events" section.)
```

### Example 3: Ask About Tags

**User Question**:
```
Какие теги существуют?
(What tags exist?)
```

**Assistant Response** (with OpenAI):
```
В системе доступны следующие теги:
- Tech: для технических мероприятий
- Art: для художественных событий
- Business: для деловых встреч
- Music: для музыкальных событий
- Education: для образовательных мероприятий
- Environment: для экологических событий

Вы можете использовать эти теги для 
организации и фильтрации мероприятий.

(The following tags are available in the system:
- Tech: for technical events
- Art: for art events
- Business: for business meetings
- Music: for music events
- Education: for educational events
- Environment: for environmental events

You can use these tags to organize and 
filter events.)
```

### Example 4: Ask About Attendees

**User Question**:
```
Кто участвует в Tech Meetup?
(Who is attending Tech Meetup?)
```

**Assistant Response** (with OpenAI):
```
На мероприятии "Tech Meetup" зарегистрировано 
12 участников:
1. Alice Johnson
2. Bob Smith
3. Carol Davis
... и еще 9 человек

(12 participants are registered for "Tech Meetup":
1. Alice Johnson
2. Bob Smith
3. Carol Davis
... and 9 more)
```

### Example 5: Unclear Question

**User Question**:
```
Расскажи анекдот
(Tell me a joke)
```

**Assistant Response** (with OpenAI or Fallback):
```
Я помогаю с информацией о мероприятиях в вашем 
календаре. Попросите меня рассказать о ваших 
событиях, фильтрах или других вопросах, связанных 
с системой управления мероприятиями.

(I help with information about events in your 
calendar. Ask me to tell you about your events, 
filters, or other event management system questions.)
```

---

## 🔑 Environment Configuration

### Using OpenAI Integration

**Step 1**: Get API Key from openai.com
```
Your API Key: sk-proj-xxxxxxxxxxxxx
```

**Step 2**: Update .env file
```env
# .env
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx
```

**Step 3**: Restart backend
```bash
docker-compose restart backend
```

**Step 4**: Test in Assistant
- Ask any question
- Backend will call OpenAI API
- Receive intelligent, context-aware response

### Without OpenAI Integration

Just leave it empty:
```env
# .env
OPENAI_API_KEY=
```

System will automatically use rule-based fallback responses.

---

## 📡 API Usage Examples

### Get All Tags

```bash
curl -X GET "http://localhost:5000/api/tags"
```

**Response**:
```json
[
  {"id": "uuid1", "name": "Tech"},
  {"id": "uuid2", "name": "Art"},
  {"id": "uuid3", "name": "Business"},
  {"id": "uuid4", "name": "Music"},
  {"id": "uuid5", "name": "Education"},
  {"id": "uuid6", "name": "Environment"}
]
```

### Get Events with Tags Filter

```bash
curl -X GET "http://localhost:5000/api/events?tags=Tech,Business" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response**:
```json
[
  {
    "id": "event1",
    "title": "Tech Conference",
    "description": "Annual conference",
    "dateTime": "2025-12-15T09:00:00Z",
    "location": "Convention Center",
    "capacity": 500,
    "isPublic": true,
    "organizerId": "org1",
    "participantCount": 45,
    "tags": [
      {"id": "uuid1", "name": "Tech"},
      {"id": "uuid3", "name": "Business"}
    ]
  }
]
```

### Ask Assistant a Question

```bash
curl -X POST "http://localhost:5000/api/assistant" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "question": "Когда мое следующее мероприятие?"
  }'
```

**Response**:
```json
{
  "answer": "Ваше следующее мероприятие - 'Tech Meetup' запланировано на 20 ноября в 18:00..."
}
```

### Create Event with Tags

```bash
curl -X POST "http://localhost:5000/api/events" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Summer Tech Bootcamp",
    "description": "Intensive summer programming course",
    "dateTime": "2025-06-01T09:00:00Z",
    "location": "Tech Hub",
    "capacity": 30,
    "isPublic": true,
    "tags": ["Tech", "Education", "Community"]
  }'
```

**Response**:
```json
{
  "id": "new-event-uuid",
  "title": "Summer Tech Bootcamp",
  "tags": [
    {"id": "uuid1", "name": "Tech"},
    {"id": "uuid5", "name": "Education"},
    {"id": "uuid6", "name": "Community"}
  ],
  "organizerId": "your-user-id",
  "participantCount": 0
}
```

---

## ✅ Validation Examples

### Valid Tag Input
```
✅ Tags: ["Tech", "Business", "Community"]  // 3 tags - OK
✅ Tags: ["Art", "Music"]                   // 2 tags - OK
✅ Tags: ["Education"]                      // 1 tag - OK
✅ Tags: []                                 // No tags - OK (optional)
```

### Invalid Tag Input
```
❌ Tags: ["Tech", "Business", "Community", "Music", "Art", "Env"]  // 6 tags - EXCEEDS MAX
❌ Tags: ["Tech", "tech", "TECH"]  // Case-insensitive duplicates - DEDUPLICATED to ["Tech"]
❌ Tags: ["", "Tech", "  "]  // Empty tags - FILTERED OUT
```

---

## 🎨 Tag Color Reference

| Tag | Color | HTML Class |
|-----|-------|-----------|
| Tech | Blue | bg-blue-100, text-blue-800 |
| Art | Purple | bg-purple-100, text-purple-800 |
| Business | Green | bg-green-100, text-green-800 |
| Music | Pink | bg-pink-100, text-pink-800 |
| Education | Yellow | bg-yellow-100, text-yellow-800 |
| Environment | Emerald | bg-emerald-100, text-emerald-800 |

---

## 🚀 Common Workflows

### Workflow 1: Plan a Company Tech Event

1. **Create Event**
   - Click "Create Event"
   - Title: "Q4 Tech Roundtable"
   - Add tags: "Tech", "Business"
   - Save

2. **View in Calendar**
   - Go to "My Events"
   - See event colored blue (Tech color)

3. **Invite Participants**
   - Share link to colleagues
   - They can see the event and join

4. **Get AI Summary**
   - Go to "Assistant"
   - Ask: "Сколько уже зарегистрировано на Q4 Tech Roundtable?"
   - Get: "X участников зарегистрировано"

### Workflow 2: Discover Events by Interest

1. **Browse Events**
   - Go to "Events" page
   - See all public events

2. **Filter by Tags**
   - Select "Art" in filter
   - See only art-related events

3. **Join Interesting Event**
   - Click event
   - Click "Join"
   - Confirm

4. **Get Reminders**
   - Go to "Assistant"
   - Ask: "Напомни о моих событиях на этой неделе"
   - Get: List of events

### Workflow 3: Organize Multi-Themed Event

1. **Create Complex Event**
   - Title: "Hackathon"
   - Tags: "Tech", "Art", "Community", "Education"

2. **Promote Event**
   - Multiple interest groups can find it

3. **Track Stats**
   - Ask Assistant: "Какое распределение участников?"
   - See: X tech people, Y artists, Z students

---

## 📞 Support

For questions about features, see:
- COMPLETION_REPORT.md - Detailed implementation
- VERIFICATION_CHECKLIST.md - Requirements checklist
- README.md - Quick start guide

For API documentation, visit:
- Swagger: http://localhost:5000/swagger

For deployment help:
- docs/SETUP.md - Installation guide
- docs/ARCHITECTURE.md - System design

