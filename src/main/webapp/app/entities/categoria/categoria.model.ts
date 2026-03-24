export interface ICategoria {
  id: number;
  nombre?: string | null;
  descripcion?: string | null;
  icono?: string | null;
  activo?: boolean | null;
}

export type NewCategoria = Omit<ICategoria, 'id'> & { id: null };
