import { Injectable } from '@angular/core';
import { Event } from '../models/event.model';

@Injectable({ providedIn: 'root' })
export class MockDataService {
  private tags = ['Tech', 'Art', 'Business', 'Music', 'Education', 'Environment'];

  private mockEvents: Event[] = [
    {
      id: '1',
      title: 'Tech Conference 2025',
      description: 'Annual technology conference featuring the latest in AI and cloud computing',
      dateTime: '2025-12-15T09:00:00Z',
      location: 'Innovation Hub, Silicon Valley',
      capacity: 500,
      isPublic: true,
      organizerId: 'org1',
      createdAt: '2025-11-01T00:00:00Z',
      category: 'Technology',
      participants: 342,
      tags: ['Tech', 'Business']
    },
    {
      id: '2',
      title: 'Startup Networking Event',
      description: 'Connect with fellow entrepreneurs and investors',
      dateTime: '2025-11-20T18:30:00Z',
      location: 'Startup Central, New York',
      capacity: 100,
      isPublic: true,
      organizerId: 'org2',
      createdAt: '2025-10-15T00:00:00Z',
      category: 'Networking',
      participants: 85,
      tags: ['Business']
    },
    {
      id: '3',
      title: 'Green Energy Summit',
      description: 'Discussing sustainable energy solutions for the future',
      dateTime: '2025-12-01T10:00:00Z',
      location: 'Eco Center, San Francisco',
      capacity: 300,
      isPublic: true,
      organizerId: 'org3',
      createdAt: '2025-10-20T00:00:00Z',
      category: 'Environment',
      participants: 275,
      tags: ['Environment']
    },
    {
      id: '4',
      title: 'Private Investment Meeting',
      description: 'Exclusive meeting for accredited investors',
      dateTime: '2025-11-25T14:00:00Z',
      location: 'Financial District, London',
      capacity: 50,
      isPublic: false,
      organizerId: 'org4',
      createdAt: '2025-11-05T00:00:00Z',
      category: 'Finance',
      participants: 30,
      tags: ['Business']
    },
    {
      id: '5',
      title: 'Art & Tech Festival',
      description: 'Exploring the intersection of art and technology',
      dateTime: '2025-12-10T11:00:00Z',
      location: 'Modern Art Museum, Paris',
      capacity: 1000,
      isPublic: true,
      organizerId: 'org5',
      createdAt: '2025-11-01T00:00:00Z',
      category: 'Art & Technology',
      participants: 789,
      tags: ['Art', 'Tech']
    },
    {
      id: '6',
      title: 'Blockchain Workshop',
      description: 'Hands-on workshop about blockchain development',
      dateTime: '2025-11-30T09:00:00Z',
      location: 'Tech Campus, Berlin',
      capacity: 75,
      isPublic: true,
      organizerId: 'org6',
      createdAt: '2025-10-25T00:00:00Z',
      category: 'Education',
      participants: 60,
      tags: ['Tech', 'Education']
    }
  ];

  constructor() {}

  getAvailableTags(): string[] {
    return this.tags.slice();
  }

  getMockEvents(): Event[] {
    return this.mockEvents.slice();
  }

  getMockEvent(id: string): Event | undefined {
    return this.mockEvents.find(e => e.id === id);
  }

  getPublicEvents(): Event[] {
    return this.mockEvents.filter(e => e.isPublic);
  }

  getEventsByTags(tags: string[]): Event[] {
    if (!tags || !tags.length) return this.getMockEvents();
    const lowered = tags.map(t => t.toLowerCase());
    return this.mockEvents.filter(e => (e.tags || []).some(t => lowered.includes(t.toLowerCase())));
  }

  // Add a new tag (unique case-insensitive)
  addTag(tag: string) {
    const t = tag?.trim();
    if (!t) return;
    if (!this.tags.some(x => x.toLowerCase() === t.toLowerCase())) this.tags.push(t);
  }
}
