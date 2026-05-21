import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EventService } from '../../core/services/event';

@Component({
  selector: 'app-event-create',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './event-create.html',
  styleUrl: './event-create.scss',
})
export class EventCreateComponent {
  form: FormGroup;
  errorMessage = '';
  loading = false;

  categories = ['Konser', 'Spor', 'Teknoloji', 'Sanat', 'Eğitim', 'Diğer'];

  constructor(
    private fb: FormBuilder,
    private eventService: EventService,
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

  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMessage = '';

    const formValue = this.form.value;
    const data = {
      ...formValue,
      time: formValue.time + ':00',
    };

    this.eventService.create(data).subscribe({
      next: (res) => {
        this.router.navigate(['/events', res.event_id]);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Etkinlik oluşturulurken hata oluştu.';
        this.loading = false;
      },
    });
  }
}
