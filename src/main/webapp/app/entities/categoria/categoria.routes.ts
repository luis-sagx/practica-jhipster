import { Routes } from '@angular/router';

import { ASC } from 'app/config/navigation.constants';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';

import CategoriaResolve from './route/categoria-routing-resolve.service';

const categoriaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/categoria').then(m => m.Categoria),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/categoria-detail').then(m => m.CategoriaDetail),
    resolve: {
      categoria: CategoriaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/categoria-update').then(m => m.CategoriaUpdate),
    resolve: {
      categoria: CategoriaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/categoria-update').then(m => m.CategoriaUpdate),
    resolve: {
      categoria: CategoriaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default categoriaRoute;
