import { Routes } from '@angular/router';

import { Home } from './dashboard/pages/home/home';
import { RegistroMascota } from './mascotas/pages/registro-mascota/registro-mascota';
import { AgendaCitas } from './citas/pages/agenda-citas/agenda-citas';
import { HistorialMascota } from './historial/pages/historial-mascota/historial-mascota';

export const routes: Routes = [

    {
        path: '',
        component: Home
    },

    {
        path: 'mascotas',
        component: RegistroMascota
    },

    {
        path: 'citas',
        component: AgendaCitas
    },

    {
        path: 'historial',
        component: HistorialMascota
    },

    {
        path: '**',
        redirectTo: ''
    }

];