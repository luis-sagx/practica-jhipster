import { beforeEach, describe, expect, it, vitest } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { Subject, from, of } from 'rxjs';

import { ICategoria } from 'app/entities/categoria/categoria.model';
import { CategoriaService } from 'app/entities/categoria/service/categoria.service';
import { IEtiqueta } from 'app/entities/etiqueta/etiqueta.model';
import { EtiquetaService } from 'app/entities/etiqueta/service/etiqueta.service';
import { IProveedor } from 'app/entities/proveedor/proveedor.model';
import { ProveedorService } from 'app/entities/proveedor/service/proveedor.service';
import { IProducto } from '../producto.model';
import { ProductoService } from '../service/producto.service';

import { ProductoFormService } from './producto-form.service';
import { ProductoUpdate } from './producto-update';

describe('Producto Management Update Component', () => {
  let comp: ProductoUpdate;
  let fixture: ComponentFixture<ProductoUpdate>;
  let activatedRoute: ActivatedRoute;
  let productoFormService: ProductoFormService;
  let productoService: ProductoService;
  let categoriaService: CategoriaService;
  let proveedorService: ProveedorService;
  let etiquetaService: EtiquetaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: {
            params: from([{}]),
          },
        },
      ],
    });

    fixture = TestBed.createComponent(ProductoUpdate);
    activatedRoute = TestBed.inject(ActivatedRoute);
    productoFormService = TestBed.inject(ProductoFormService);
    productoService = TestBed.inject(ProductoService);
    categoriaService = TestBed.inject(CategoriaService);
    proveedorService = TestBed.inject(ProveedorService);
    etiquetaService = TestBed.inject(EtiquetaService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('should call Categoria query and add missing value', () => {
      const producto: IProducto = { id: 15581 };
      const categoria: ICategoria = { id: 24962 };
      producto.categoria = categoria;

      const categoriaCollection: ICategoria[] = [{ id: 24962 }];
      vitest.spyOn(categoriaService, 'query').mockReturnValue(of(new HttpResponse({ body: categoriaCollection })));
      const additionalCategorias = [categoria];
      const expectedCollection: ICategoria[] = [...additionalCategorias, ...categoriaCollection];
      vitest.spyOn(categoriaService, 'addCategoriaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ producto });
      comp.ngOnInit();

      expect(categoriaService.query).toHaveBeenCalled();
      expect(categoriaService.addCategoriaToCollectionIfMissing).toHaveBeenCalledWith(
        categoriaCollection,
        ...additionalCategorias.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.categoriasSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Proveedor query and add missing value', () => {
      const producto: IProducto = { id: 15581 };
      const proveedor: IProveedor = { id: 9668 };
      producto.proveedor = proveedor;

      const proveedorCollection: IProveedor[] = [{ id: 9668 }];
      vitest.spyOn(proveedorService, 'query').mockReturnValue(of(new HttpResponse({ body: proveedorCollection })));
      const additionalProveedors = [proveedor];
      const expectedCollection: IProveedor[] = [...additionalProveedors, ...proveedorCollection];
      vitest.spyOn(proveedorService, 'addProveedorToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ producto });
      comp.ngOnInit();

      expect(proveedorService.query).toHaveBeenCalled();
      expect(proveedorService.addProveedorToCollectionIfMissing).toHaveBeenCalledWith(
        proveedorCollection,
        ...additionalProveedors.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.proveedorsSharedCollection()).toEqual(expectedCollection);
    });

    it('should call Etiqueta query and add missing value', () => {
      const producto: IProducto = { id: 15581 };
      const etiquetas: IEtiqueta[] = [{ id: 11114 }];
      producto.etiquetas = etiquetas;

      const etiquetaCollection: IEtiqueta[] = [{ id: 11114 }];
      vitest.spyOn(etiquetaService, 'query').mockReturnValue(of(new HttpResponse({ body: etiquetaCollection })));
      const additionalEtiquetas = [...etiquetas];
      const expectedCollection: IEtiqueta[] = [...additionalEtiquetas, ...etiquetaCollection];
      vitest.spyOn(etiquetaService, 'addEtiquetaToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ producto });
      comp.ngOnInit();

      expect(etiquetaService.query).toHaveBeenCalled();
      expect(etiquetaService.addEtiquetaToCollectionIfMissing).toHaveBeenCalledWith(
        etiquetaCollection,
        ...additionalEtiquetas.map(i => expect.objectContaining(i) as typeof i),
      );
      expect(comp.etiquetasSharedCollection()).toEqual(expectedCollection);
    });

    it('should update editForm', () => {
      const producto: IProducto = { id: 15581 };
      const categoria: ICategoria = { id: 24962 };
      producto.categoria = categoria;
      const proveedor: IProveedor = { id: 9668 };
      producto.proveedor = proveedor;
      const etiqueta: IEtiqueta = { id: 11114 };
      producto.etiquetas = [etiqueta];

      activatedRoute.data = of({ producto });
      comp.ngOnInit();

      expect(comp.categoriasSharedCollection()).toContainEqual(categoria);
      expect(comp.proveedorsSharedCollection()).toContainEqual(proveedor);
      expect(comp.etiquetasSharedCollection()).toContainEqual(etiqueta);
      expect(comp.producto).toEqual(producto);
    });
  });

  describe('save', () => {
    it('should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<IProducto>();
      const producto = { id: 1896 };
      vitest.spyOn(productoFormService, 'getProducto').mockReturnValue(producto);
      vitest.spyOn(productoService, 'update').mockReturnValue(saveSubject);
      vitest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ producto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(producto);
      saveSubject.complete();

      // THEN
      expect(productoFormService.getProducto).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(productoService.update).toHaveBeenCalledWith(expect.objectContaining(producto));
      expect(comp.isSaving()).toEqual(false);
    });

    it('should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<IProducto>();
      const producto = { id: 1896 };
      vitest.spyOn(productoFormService, 'getProducto').mockReturnValue({ id: null });
      vitest.spyOn(productoService, 'create').mockReturnValue(saveSubject);
      vitest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ producto: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.next(producto);
      saveSubject.complete();

      // THEN
      expect(productoFormService.getProducto).toHaveBeenCalled();
      expect(productoService.create).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<IProducto>();
      const producto = { id: 1896 };
      vitest.spyOn(productoService, 'update').mockReturnValue(saveSubject);
      vitest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ producto });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving()).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(productoService.update).toHaveBeenCalled();
      expect(comp.isSaving()).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareCategoria', () => {
      it('should forward to categoriaService', () => {
        const entity = { id: 24962 };
        const entity2 = { id: 11537 };
        vitest.spyOn(categoriaService, 'compareCategoria');
        comp.compareCategoria(entity, entity2);
        expect(categoriaService.compareCategoria).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareProveedor', () => {
      it('should forward to proveedorService', () => {
        const entity = { id: 9668 };
        const entity2 = { id: 23574 };
        vitest.spyOn(proveedorService, 'compareProveedor');
        comp.compareProveedor(entity, entity2);
        expect(proveedorService.compareProveedor).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareEtiqueta', () => {
      it('should forward to etiquetaService', () => {
        const entity = { id: 11114 };
        const entity2 = { id: 11529 };
        vitest.spyOn(etiquetaService, 'compareEtiqueta');
        comp.compareEtiqueta(entity, entity2);
        expect(etiquetaService.compareEtiqueta).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
