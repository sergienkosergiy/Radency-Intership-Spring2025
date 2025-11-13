import { Injectable } from '@angular/core';
import { EventItem } from './api.service';

@Injectable({ providedIn: 'root' })
export class MockDataService {
  private user = { id: 'user-1', email: 'test@test.com', fullName: 'Test User' };

  private events: EventItem[] = [
    {
      id: 'e1', title: 'Public Meetup', description: 'Community meetup', dateTime: new Date(Date.now() + 5*24*3600*1000).toISOString(),
      location: 'HQ', capacity: 50, isPublic: true, organizerId: 'user-1', participantCount: 3, tags: ['Community','Tech']
    },
    {
      id: 'e2', title: 'Workshop', description: 'Hands-on workshop', dateTime: new Date(Date.now() + 10*24*3600*1000).toISOString(),
      location: 'Room 2', capacity: 20, isPublic: true, organizerId: 'user-2', participantCount: 1, tags: ['Education']
    },
    {
      id: 'e3', title: 'Private Gathering', description: 'Invite only', dateTime: new Date(Date.now() + 15*24*3600*1000).toISOString(),
      location: 'Secret', capacity: null, isPublic: false, organizerId: 'user-1', participantCount: 0, tags: ['Private']
    }
  ];

  getAllEvents(): EventItem[] { return this.events.slice(); }
  getAvailableTags(): string[] { return Array.from(new Set(this.events.flatMap(e => e.tags ?? []))); }
  getMockUser() { return this.user; }
}
