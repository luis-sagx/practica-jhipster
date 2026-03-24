import { IEtiqueta, NewEtiqueta } from './etiqueta.model';

export const sampleWithRequiredData: IEtiqueta = {
  id: 26851,
  nombre: 'clearly since',
};

export const sampleWithPartialData: IEtiqueta = {
  id: 23426,
  nombre: 'ha astride sunny',
};

export const sampleWithFullData: IEtiqueta = {
  id: 3801,
  nombre: 'guacamole',
  color: 'yellow',
};

export const sampleWithNewData: NewEtiqueta = {
  nombre: 'joyfully pressure across',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
