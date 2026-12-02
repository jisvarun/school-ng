import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Brightwood Academy | Learn boldly',
    loadComponent: () => import('./pages/home.component').then((module) => module.HomeComponent),
  },
  {
    path: 'about',
    title: 'About us | Brightwood Academy',
    loadComponent: () => import('./pages/about.component').then((module) => module.AboutComponent),
  },
  {
    path: 'faculty',
    title: 'Our faculty | Brightwood Academy',
    loadComponent: () => import('./pages/faculty.component').then((module) => module.FacultyComponent),
  },
  {
    path: 'news',
    title: 'Campus journal | Brightwood Academy',
    loadComponent: () => import('./pages/news.component').then((module) => module.NewsComponent),
  },
  {
    path: 'contact',
    title: 'Get in touch | Brightwood Academy',
    loadComponent: () => import('./pages/contact.component').then((module) => module.ContactComponent),
  },
  {
    path: 'submissions',
    title: 'Contact submissions | Brightwood Academy',
    loadComponent: () =>
      import('./pages/submissions.component').then((module) => module.SubmissionsComponent),
  },
  { path: '**', redirectTo: '' },
];
