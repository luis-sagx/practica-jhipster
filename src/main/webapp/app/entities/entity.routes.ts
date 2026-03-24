import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'authority',
    data: { pageTitle: 'Authorities' },
    loadChildren: () => import('./admin/authority/authority.routes'),
  },
  {
    path: 'user-management',
    data: { pageTitle: 'UserManagements' },
    loadChildren: () => import('./admin/user-management/user-management.routes'),
  },
  {
    path: 'categoria',
    data: { pageTitle: 'Categorias' },
    loadChildren: () => import('./categoria/categoria.routes'),
  },
  {
    path: 'producto',
    data: { pageTitle: 'Productos' },
    loadChildren: () => import('./producto/producto.routes'),
  },
  {
    path: 'proveedor',
    data: { pageTitle: 'Proveedors' },
    loadChildren: () => import('./proveedor/proveedor.routes'),
  },
  {
    path: 'etiqueta',
    data: { pageTitle: 'Etiquetas' },
    loadChildren: () => import('./etiqueta/etiqueta.routes'),
  },
  /* jhipster-needle-add-entity-route - JHipster will add entity modules routes here */
];

export default routes;
