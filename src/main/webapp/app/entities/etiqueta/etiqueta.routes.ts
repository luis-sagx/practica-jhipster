import { Routes } from '@angular/router';

import { ASC } from 'app/config/navigation.constants';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';

import EtiquetaResolve from './route/etiqueta-routing-resolve.service';

const etiquetaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/etiqueta').then(m => m.Etiqueta),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/etiqueta-detail').then(m => m.EtiquetaDetail),
    resolve: {
      etiqueta: EtiquetaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/etiqueta-update').then(m => m.EtiquetaUpdate),
    resolve: {
      etiqueta: EtiquetaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/etiqueta-update').then(m => m.EtiquetaUpdate),
    resolve: {
      etiqueta: EtiquetaResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default etiquetaRoute;
