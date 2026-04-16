import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  { 
    path: 'users',
    loadComponent: () => import('./features/users/components/user-table/user-table.component')
      .then(m => m.UserTableComponent)
  },
  { path: '**', redirectTo: '/users' }
];