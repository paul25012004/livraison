import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { ClientDashboardComponent } from './pages/client-dashboard/client-dashboard.component';
import { OrderFormComponent } from './pages/order-form/order-form.component';
import { DriverDashboardComponent } from './pages/driver-dashboard/driver-dashboard.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    {
        path: 'client', children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: ClientDashboardComponent },
            { path: 'new-order', component: OrderFormComponent }
        ]
    },
    { path: 'driver/dashboard', component: DriverDashboardComponent },
    { path: 'admin/dashboard', component: AdminDashboardComponent },
];
