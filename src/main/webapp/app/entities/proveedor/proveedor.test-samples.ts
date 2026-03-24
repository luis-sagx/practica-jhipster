import { IProveedor, NewProveedor } from './proveedor.model';

export const sampleWithRequiredData: IProveedor = {
  id: 1215,
  nombre: 'speedily parody till',
  tipo: 'DISTRIBUIDOR',
};

export const sampleWithPartialData: IProveedor = {
  id: 6996,
  nombre: 'platter',
  email: '"P;O@Of.I;00z',
  telefono: 'inasmuch outnumber y',
  tipo: 'DIRECTO',
};

export const sampleWithFullData: IProveedor = {
  id: 2129,
  nombre: 'hence contravene those',
  contacto: 'blah geez off',
  email: 'HX&@jLNO8.t%Ch',
  telefono: 'favorite midst',
  direccion: 'before pace',
  tipo: 'INTERNACIONAL',
  activo: true,
};

export const sampleWithNewData: NewProveedor = {
  nombre: 'provided',
  tipo: 'DIRECTO',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
