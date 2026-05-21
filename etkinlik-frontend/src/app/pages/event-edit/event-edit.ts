import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EventService } from '../../core/services/event';

@Component({
  selector: 'app-event-edit',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './event-edit.html',
  styleUrl: './event-edit.scss',
})
export class EventEditComponent implements OnInit {
  form: FormGroup;
  errorMessage = '';
  loading = false;
  eventId!: number;

  categories = ['Konser', 'Spor', 'Teknoloji', 'Sanat', 'Eğitim', 'Diğer'];

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      date: ['', Validators.required],
      time: ['', Validators.required],
      location: ['', Validators.required],
      description: [''],
      category: ['', Validators.required],
    });
  }

  ngOnInit() {
    this.eventId = +this.route.snapshot.paramMap.get('id')!;
    this.eventService.getById(this.eventId).subscribe({
      next: (event) => {
        this.form.patchValue({
          title: event.title,
          date: event.date,
          time: event.time.substring(0, 5),
          location: event.location,
          description: event.description,
          category: event.category,
        });
      },
      error: () => {
        this.errorMessage = 'Etkinlik bilgileri yüklenemedi.';
      },
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMessage = '';

    const formValue = this.form.value;
    const data = {
      ...formValue,
      time: formValue.time + ':00',
    };

    this.eventService.update(this.eventId, data).subscribe({
      next: () => {
        this.router.navigate(['/events', this.eventId]);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Güncelleme sırasında hata oluştu.';
        this.loading = false;
      },
    });
  }
}
