import dayjs from 'dayjs/esm';

import { ICategoria } from 'app/entities/categoria/categoria.model';
import { EstadoProducto } from 'app/entities/enumerations/estado-producto.model';
import { IEtiqueta } from 'app/entities/etiqueta/etiqueta.model';
import { IProveedor } from 'app/entities/proveedor/proveedor.model';

export interface IProducto {
  id: number;
  nombre?: string | null;
  descripcion?: string | null;
  precio?: number | null;
  precioOferta?: number | null;
  stock?: number | null;
  stockMinimo?: number | null;
  sku?: string | null;
  imagen?: string | null;
  imagenContentType?: string | null;
  estado?: keyof typeof EstadoProducto | null;
  fechaIngreso?: dayjs.Dayjs | null;
  categoria?: Pick<ICategoria, 'id' | 'nombre'> | null;
  proveedor?: Pick<IProveedor, 'id' | 'nombre'> | null;
  etiquetas?: Pick<IEtiqueta, 'id' | 'nombre'>[] | null;
}

export type NewProducto = Omit<IProducto, 'id'> & { id: null };
