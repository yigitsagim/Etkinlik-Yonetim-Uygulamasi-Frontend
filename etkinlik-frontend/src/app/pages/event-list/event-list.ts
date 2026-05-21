import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EventService } from '../../core/services/event';
import { Event } from '../../models/event.model';
import { TimeFormatPipe } from '../../shared/time-format-pipe';
import { DateFormatPipe } from '../../shared/date-format-pipe';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [RouterLink, FormsModule, TimeFormatPipe, DateFormatPipe],
  templateUrl: './event-list.html',
  styleUrl: './event-list.scss',
})
export class EventListComponent implements OnInit {
  events: Event[] = [];
  totalPages = 0;
  currentPage = 0;
  keyword = '';
  loading = false;
  errorMessage = '';

  constructor(private eventService: EventService) {}

  ngOnInit() {
    this.loadEvents();
  }

  loadEvents() {
    this.loading = true;
    this.eventService.getAll(this.currentPage, 9).subscribe({
      next: (res) => {
        this.events = res.content;
        this.totalPages = res.totalPages;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Etkinlikler yuklenirken hata olustu.';
        this.loading = false;
      },
    });
  }

  onSearch() {
    this.currentPage = 0;
    if (this.keyword.trim() === '') {
      this.loadEvents();
      return;
    }
    this.loading = true;
    this.eventService.search(this.keyword, this.currentPage, 9).subscribe({
      next: (res) => {
        this.events = res.content;
        this.totalPages = res.totalPages;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Arama sirasinda hata olustu.';
        this.loading = false;
      },
    });
  }

  goToPage(page: number) {
    this.currentPage = page;
    this.keyword.trim() === '' ? this.loadEvents() : this.onSearch();
  }

  getPages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }
}
