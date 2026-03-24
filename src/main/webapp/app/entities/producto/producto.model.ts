import { ICategoria } from 'app/entities/categoria/categoria.model';

export interface IProducto {
  id: number;
  nombre?: string | null;
  descripcion?: string | null;
  precio?: number | null;
  stock?: number | null;
  activo?: boolean | null;
  categoria?: ICategoria | null;
}

export type NewProducto = Omit<IProducto, 'id'> & { id: null };
