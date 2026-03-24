import { beforeEach, describe, expect, it, vitest } from 'vitest';
import { HttpResponse } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';

import { Subject, from, of } from 'rxjs';

import { ICategoria } from 'app/entities/categoria/categoria.model';
import { CategoriaService } from 'app/entities/categoria/service/categoria.service';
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

    it('should update editForm', () => {
      const producto: IProducto = { id: 15581 };
      const categoria: ICategoria = { id: 24962 };
      producto.categoria = categoria;

      activatedRoute.data = of({ producto });
      comp.ngOnInit();

      expect(comp.categoriasSharedCollection()).toContainEqual(categoria);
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
  });
});
