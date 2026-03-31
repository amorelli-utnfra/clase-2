import { Routes } from '@angular/router';
import { Home } from './componentes/home/home';
import { About } from './componentes/about/about';
import { Contact } from './componentes/contact/contact';
import { Error } from './componentes/error/error';
import { Catalogo } from './componentes/catalogo/catalogo';
import { DetalleProducto } from './componentes/detalle-producto/detalle-producto';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: Home
    },
    {
        path: 'about',
        component: About,
    },
    {
        path: 'contact',
        component: Contact
    },
    {
        path: 'catalogo',
        component: Catalogo,
        children: [
            {
                path: ':id',
                component: DetalleProducto
            }
        ]
    },
    {
        path: '**',
        component: Error
    }

];
