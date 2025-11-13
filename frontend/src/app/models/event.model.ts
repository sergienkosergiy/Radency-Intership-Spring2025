export interface Event {
  id: string;
  title: string;
  description: string;
  dateTime: string;
  location: string;
  capacity: number | null;
  isPublic: boolean;
  organizerId: string;
  createdAt: string;
  category?: string;
  participants?: number;
  tags?: string[];
}

export interface EventParticipant {
  eventId: string;
  userId: string;
  joinedAt: string;
}
