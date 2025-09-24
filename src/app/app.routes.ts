import { Routes } from '@angular/router';
import { AuthGuard } from './services/auth.guard';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
    canActivate: [AuthGuard],
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'results/:taskId/:submissionId',
    loadComponent: () => import('./pages/results/results.page').then(m => m.ResultsPage),
    canActivate: [AuthGuard],
  },
  {
    path: 'review/:taskId/:submissionId',
    loadComponent: () => import('./pages/review/review.page').then(m => m.ReviewPage),
    canActivate: [AuthGuard],
  },
];
