Event Management System — Overview (English)

This short document explains how the application works from a user's point of view and briefly describes the main components and flows.

1. Purpose

The Event Management System allows users to create, discover, and join events. It supports user registration and authentication, event categories, participation management, and a calendar view of events.

2. Main actors

- Guest / Anonymous user: can browse public events and categories
- Registered user: can create events, join events, and view personal events
- Organizer: a registered user who creates events

3. Typical user flow

- Sign up or log in using your credentials.
- Browse events on the home or calendar view. Use filters by date or category.
- Open an event detail page to view full information and join the event (if available).
- Create a new event via the "Create Event" form: provide title, description, date and time, location, capacity and category.
- View your own events under profile or the "My Events" section.

4. Key components (high level)

- Frontend (Angular): Single Page Application that handles UI, client-side routing, and communicates with the backend via REST API.
- Backend (ASP.NET Core): REST API providing authentication (JWT), event management endpoints, user endpoints, and health checks.
- Database (PostgreSQL): Stores users, events, participants, and other domain entities. EF Core handles migrations and schema.

5. Operation Notes

- Authentication: the app uses JWT access tokens returned after login. The frontend stores them and supplies the `Authorization: Bearer <token>` header for protected requests.
- Proxy (dev): For development the `frontend/proxy.conf.json` forwards `/api` calls to the backend to avoid CORS issues.
- Seeding: the backend may seed a small set of demo users and events on first run for easier testing.

6. Demo video guidance (if present)

- The demo video should show a short walkthrough: logging in, creating an event, joining an event, and opening the calendar view.
- Recommended sections and timestamps to include in `overview_en.md` if you add a transcript.

7. Troubleshooting

- If API calls fail in dev, verify the backend is running and `proxy.conf.json` targets the correct port (default dev backend port: 7000).
- Use Swagger at `http://localhost:7000/swagger` to exercise API endpoints directly.

---

If you want, I can also generate a short script to produce a lightweight HTML page that embeds an externally hosted demo video (YouTube/Vimeo) and places it under `docs/video/demo.html`.