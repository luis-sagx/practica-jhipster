import { IProducto } from 'app/entities/producto/producto.model';

export interface IEtiqueta {
  id: number;
  nombre?: string | null;
  color?: string | null;
  productos?: Pick<IProducto, 'id'>[] | null;
}

export type NewEtiqueta = Omit<IEtiqueta, 'id'> & { id: null };
