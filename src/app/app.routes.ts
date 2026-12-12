import { Routes } from '@angular/router';
export const routes: Routes = [
  {
    path: '',
    title: 'Peter Kam | Home',
    loadComponent: () => import('./home').then((m) => m.Home),
  },
  {
    path: 'resume',
    title: 'Peter Kam | Résumé',
    loadComponent: () => import('./resume').then((m) => m.Resume),
  },
  {
    path: '**',
    title: 'Page not found | Peter Kam',
    loadComponent: () => import('./not-found').then((m) => m.NotFound),
  },
];
