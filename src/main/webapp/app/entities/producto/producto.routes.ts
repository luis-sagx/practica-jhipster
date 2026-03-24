import { Routes } from '@angular/router';

import { ASC } from 'app/config/navigation.constants';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';

import ProductoResolve from './route/producto-routing-resolve.service';

const productoRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/producto').then(m => m.Producto),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/producto-detail').then(m => m.ProductoDetail),
    resolve: {
      producto: ProductoResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/producto-update').then(m => m.ProductoUpdate),
    resolve: {
      producto: ProductoResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/producto-update').then(m => m.ProductoUpdate),
    resolve: {
      producto: ProductoResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default productoRoute;
