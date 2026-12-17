import { CenterPortal } from './center/portal';
import { CenterDashboard } from './center/dashboard';
import { ManageStudents } from './center/students';
import { ManageCourses } from './center/courses';
import { AssociatedTrainers } from './center/trainers';
import { Dashboard } from './admin/dashboard';
import { ManageCenters } from './admin/centers';
import { ManageTrainers } from './admin/trainers';
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';
import { Trainers } from './pages/trainers/trainers';
import { TrainingCenters } from './pages/training-centers/training-centers';

export const routes: Routes = [
  { path: '', component: Home, title: 'Cambridge Accreditation System' },
  { path: 'training-centers', component: TrainingCenters, title: 'Training Centers | Cambridge' },
  { path: 'trainers', component: Trainers, title: 'Trainers | Cambridge' },
  { path: 'admin', component: Dashboard, title: 'Admin Dashboard | Cambridge' },
  { path: 'admin/centers', component: ManageCenters, title: 'Manage Training Centers | Cambridge' },
  { path: 'admin/trainers', component: ManageTrainers, title: 'Manage Trainers | Cambridge' },
  {
    path: 'center',
    component: CenterPortal,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: CenterDashboard,
        title: 'Center Dashboard | Cambridge',
      },
      { path: 'students', component: ManageStudents, title: 'Manage Students | Cambridge' },
      { path: 'courses', component: ManageCourses, title: 'Manage Courses | Cambridge' },
      { path: 'trainers', component: AssociatedTrainers, title: 'Associated Trainers | Cambridge' },
    ],
  },
  // Any other URL shows the Not Found page.
  { path: '**', component: NotFound, title: 'Page Not Found | Cambridge' },
];
