import { Routes } from '@angular/router';
import { PublicLayout } from './layouts/public-layout/public-layout';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('./features/public/pages/home/home').then(m => m.Home)
      },
      {
      path: 'departments',
      loadComponent: () => import('./features/public/pages/departments/departments').then(m => m.Departments)
     },
     {
      path: 'departments/:id',
      loadComponent: () => import('./features/public/pages/department-details/department-details').then(m => m.DepartmentDetails)
    },
    {
      path: 'doctors',
      loadComponent: () => import('./features/public/pages/doctors/doctors').then(m => m.Doctors)
    },
    {
      path: 'doctors/:id',
      loadComponent: () => import('./features/public/pages/doctor-details/doctor-details').then(m => m.DoctorDetails)
    },
    {
      path: 'about',
      loadComponent: () => import('./features/public/pages/about/about').then(m => m.About)
    },
    {
      path: 'contact',
      loadComponent: () => import('./features/public/pages/contact/contact').then(m => m.Contact)
    }
    ]
  }
];