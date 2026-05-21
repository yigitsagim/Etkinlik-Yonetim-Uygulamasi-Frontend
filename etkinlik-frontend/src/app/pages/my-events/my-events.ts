import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventService } from '../../core/services/event';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-my-events',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './my-events.html',
  styleUrl: './my-events.scss',
})
export class MyEventsComponent implements OnInit {
  events: Event[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';
  participants: any[] = [];
  showParticipantsModal = false;
  selectedEventTitle = '';

  constructor(private eventService: EventService) {}

  ngOnInit() {
    this.loadMyEvents();
  }

  loadMyEvents() {
    this.loading = true;
    this.eventService.getMyEvents().subscribe({
      next: (res) => {
        this.events = res;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Etkinlikler yuklenirken hata olustu.';
        this.loading = false;
      },
    });
  }

  publish(id: number) {
    this.eventService.publish(id).subscribe({
      next: () => {
        this.successMessage = 'Etkinlik yayinlandi.';
        this.loadMyEvents();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Hata olustu.';
      },
    });
  }

  pause(id: number) {
    this.eventService.pause(id).subscribe({
      next: () => {
        this.successMessage = 'Etkinlik durduruldu.';
        this.loadMyEvents();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Hata olustu.';
      },
    });
  }

  archive(id: number) {
    this.eventService.archive(id).subscribe({
      next: () => {
        this.successMessage = 'Etkinlik arsivlendi.';
        this.loadMyEvents();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Hata olustu.';
      },
    });
  }

  delete(id: number) {
    if (!confirm('Bu etkinligi silmek istediginize emin misiniz?')) return;
    this.eventService.delete(id).subscribe({
      next: () => {
        this.successMessage = 'Etkinlik silindi.';
        this.loadMyEvents();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Hata olustu.';
      },
    });
  }

  showParticipants(event: Event) {
    this.selectedEventTitle = event.title;
    this.eventService.getParticipants(event.id).subscribe({
      next: (res) => {
        this.participants = res;
        this.showParticipantsModal = true;
      },
      error: () => {
        this.errorMessage = 'Katilimcilar yuklenemedi.';
      },
    });
  }

  closeModal() {
    this.showParticipantsModal = false;
    this.participants = [];
  }
}
