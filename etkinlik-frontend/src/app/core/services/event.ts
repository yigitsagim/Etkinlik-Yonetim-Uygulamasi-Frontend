import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Event, EventCreateDto, PagedResponse } from '../../models/event.model';

@Injectable({ providedIn: 'root' })
export class EventService {
  private base = 'http://localhost:8090/api/events';

  constructor(private http: HttpClient) {}

  getAll(page = 0, size = 9) {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PagedResponse<Event>>(this.base, { params });
  }

  getMyEvents() {
    return this.http.get<Event[]>(`${this.base}/my`);
  }

  search(keyword: string, page = 0, size = 9) {
    const params = new HttpParams().set('keyword', keyword).set('page', page).set('size', size);
    return this.http.get<PagedResponse<Event>>(`${this.base}/search`, { params });
  }

  getById(id: number) {
    return this.http.get<Event>(`${this.base}/${id}`);
  }

  create(data: EventCreateDto) {
    return this.http.post<any>(`${this.base}/create`, data);
  }

  update(id: number, data: EventCreateDto) {
    return this.http.put<any>(`${this.base}/update/${id}`, data);
  }

  delete(id: number) {
    return this.http.delete<any>(`${this.base}/delete/${id}`);
  }

  publish(id: number) {
    return this.http.patch<any>(`${this.base}/${id}/publish`, {});
  }
  pause(id: number) {
    return this.http.patch<any>(`${this.base}/${id}/pause`, {});
  }
  archive(id: number) {
    return this.http.patch<any>(`${this.base}/${id}/archive`, {});
  }

  join(id: number) {
    return this.http.post<any>(`${this.base}/${id}/join`, {});
  }

  getParticipants(id: number) {
    return this.http.get<any[]>(`${this.base}/${id}/participants`);
  }
}
