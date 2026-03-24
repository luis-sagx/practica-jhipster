import dayjs from 'dayjs/esm';

import { IProducto, NewProducto } from './producto.model';

export const sampleWithRequiredData: IProducto = {
  id: 26142,
  nombre: 'till',
  precio: 21121.4,
  stock: 12604,
  estado: 'AGOTADO',
};

export const sampleWithPartialData: IProducto = {
  id: 15633,
  nombre: 'strictly',
  precio: 30383.68,
  precioOferta: 21462.34,
  stock: 8094,
  stockMinimo: 10594,
  estado: 'DESCONTINUADO',
  fechaIngreso: dayjs('2026-03-23'),
};

export const sampleWithFullData: IProducto = {
  id: 31795,
  nombre: 'er behold needily',
  descripcion: 'huzzah roasted',
  precio: 30084.89,
  precioOferta: 27403.84,
  stock: 22436,
  stockMinimo: 4943,
  sku: 'cope',
  imagen: '../fake-data/blob/hipster.png',
  imagenContentType: 'unknown',
  estado: 'AGOTADO',
  fechaIngreso: dayjs('2026-03-23'),
};

export const sampleWithNewData: NewProducto = {
  nombre: 'perfection highly quickly',
  precio: 30196.45,
  stock: 20782,
  estado: 'AGOTADO',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
