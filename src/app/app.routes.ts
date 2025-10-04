import { Routes } from '@angular/router';
import { Login } from './Pages/login/login';
import { Layput } from './Pages/layput/layput';
import { Dashboard } from './Pages/dashboard/dashboard';
import { Vechicles } from './Pages/vechicles/vechicles';
import { Booking } from './Pages/booking/booking';
export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch:'full'

    },
    {
        path:'login',
        component: Login
    },
    {
        path:'',
        component: Layput,
        children: [
            {
                path:'dashboard',
                component: Dashboard

            },
            {
                path:'vehicles',
                component:Vechicles
            },
            {
                path:'booking',
                component: Booking

            }
        ]

    }

];
