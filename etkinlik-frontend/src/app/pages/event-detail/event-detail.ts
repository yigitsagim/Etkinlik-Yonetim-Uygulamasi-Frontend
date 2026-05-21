import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EventService } from '../../core/services/event';
import { AuthService } from '../../core/services/auth';
import { Event } from '../../models/event.model';
import { TimeFormatPipe } from '../../shared/time-format-pipe';
import { DateFormatPipe } from '../../shared/date-format-pipe';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [RouterLink, TimeFormatPipe, DateFormatPipe],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.scss',
})
export class EventDetailComponent implements OnInit {
  event: Event | null = null;
  loading = false;
  errorMessage = '';
  successMessage = '';
  joining = false;

  constructor(
    private route: ActivatedRoute,
    private eventService: EventService,
    public authService: AuthService,
  ) {}

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.loading = true;
    this.eventService.getById(id).subscribe({
      next: (res) => {
        this.event = res;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Etkinlik bulunamadi.';
        this.loading = false;
      },
    });
  }

  isOwner(): boolean {
    return this.authService.currentUser()?.username === this.event?.ownerName;
  }

  joinEvent() {
    if (!this.event) return;
    this.joining = true;
    this.eventService.join(this.event.id).subscribe({
      next: (res) => {
        this.successMessage = res.message || 'Etkinlige katildiniz!';
        this.joining = false;
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Katilim sirasinda hata olustu.';
        this.joining = false;
      },
    });
  }
}
