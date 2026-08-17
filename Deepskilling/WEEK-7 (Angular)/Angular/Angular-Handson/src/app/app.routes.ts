import { Routes } from '@angular/router';

import { Home } from './home/home';
import { About } from './about/about';
import { Employee } from './employee/employee';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'employee', component: Employee },
  { path: 'about', component: About }
];