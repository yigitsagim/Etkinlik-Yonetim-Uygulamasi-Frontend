import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/events', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then((m) => m.RegisterComponent),
  },
  {
    path: 'events',
    loadComponent: () => import('./pages/event-list/event-list').then((m) => m.EventListComponent),
  },
  {
    path: 'events/create',
    loadComponent: () =>
      import('./pages/event-create/event-create').then((m) => m.EventCreateComponent),
    canActivate: [authGuard],
  },
  {
    path: 'events/:id/edit',
    loadComponent: () => import('./pages/event-edit/event-edit').then((m) => m.EventEditComponent),
    canActivate: [authGuard],
  },
  {
    path: 'events/:id',
    loadComponent: () =>
      import('./pages/event-detail/event-detail').then((m) => m.EventDetailComponent),
  },
  {
    path: 'my-events',
    loadComponent: () => import('./pages/my-events/my-events').then((m) => m.MyEventsComponent),
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: '/events' },
];
