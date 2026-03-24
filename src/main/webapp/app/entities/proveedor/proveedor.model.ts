import { TipoProveedor } from 'app/entities/enumerations/tipo-proveedor.model';

export interface IProveedor {
  id: number;
  nombre?: string | null;
  contacto?: string | null;
  email?: string | null;
  telefono?: string | null;
  direccion?: string | null;
  tipo?: keyof typeof TipoProveedor | null;
  activo?: boolean | null;
}

export type NewProveedor = Omit<IProveedor, 'id'> & { id: null };
