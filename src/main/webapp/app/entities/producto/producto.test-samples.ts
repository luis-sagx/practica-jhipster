import { IProducto, NewProducto } from './producto.model';

export const sampleWithRequiredData: IProducto = {
  id: 26142,
  nombre: 'till',
  precio: 21121.4,
  stock: 12604,
};

export const sampleWithPartialData: IProducto = {
  id: 9891,
  nombre: 'catalog diagram rapidly',
  precio: 16696.25,
  stock: 9675,
  activo: false,
};

export const sampleWithFullData: IProducto = {
  id: 31795,
  nombre: 'er behold needily',
  descripcion: 'huzzah roasted',
  precio: 30084.89,
  stock: 27404,
  activo: false,
};

export const sampleWithNewData: NewProducto = {
  nombre: 'perfection highly quickly',
  precio: 30196.45,
  stock: 20782,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
