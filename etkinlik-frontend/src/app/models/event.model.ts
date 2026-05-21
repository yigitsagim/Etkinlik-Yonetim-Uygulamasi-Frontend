export type EventStatus = 'PUBLISHED' | 'PAUSED' | 'ARCHIVED';

export interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: string;
  status: EventStatus;
  ownerName: string;
}

export interface EventCreateDto {
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: string;
}

export interface PagedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
