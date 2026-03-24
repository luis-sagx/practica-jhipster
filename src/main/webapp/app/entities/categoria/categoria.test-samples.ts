import { ICategoria, NewCategoria } from './categoria.model';

export const sampleWithRequiredData: ICategoria = {
  id: 16672,
  nombre: 'clavicle',
};

export const sampleWithPartialData: ICategoria = {
  id: 16150,
  nombre: 'cheerfully er fraternise',
};

export const sampleWithFullData: ICategoria = {
  id: 12751,
  nombre: 'what unlucky yowza',
  descripcion: 'respray',
  icono: 'astride',
  activo: true,
};

export const sampleWithNewData: NewCategoria = {
  nombre: 'unbalance delightfully like',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
