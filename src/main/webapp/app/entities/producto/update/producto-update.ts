import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { ICategoria } from 'app/entities/categoria/categoria.model';
import { CategoriaService } from 'app/entities/categoria/service/categoria.service';
import { AlertError } from 'app/shared/alert/alert-error';
import { IProducto } from '../producto.model';
import { ProductoService } from '../service/producto.service';

import { ProductoFormGroup, ProductoFormService } from './producto-form.service';

@Component({
  selector: 'jhi-producto-update',
  templateUrl: './producto-update.html',
  imports: [FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class ProductoUpdate implements OnInit {
  readonly isSaving = signal(false);
  producto: IProducto | null = null;

  categoriasSharedCollection = signal<ICategoria[]>([]);

  protected productoService = inject(ProductoService);
  protected productoFormService = inject(ProductoFormService);
  protected categoriaService = inject(CategoriaService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: ProductoFormGroup = this.productoFormService.createProductoFormGroup();

  compareCategoria = (o1: ICategoria | null, o2: ICategoria | null): boolean => this.categoriaService.compareCategoria(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ producto }) => {
      this.producto = producto;
      if (producto) {
        this.updateForm(producto);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const producto = this.productoFormService.getProducto(this.editForm);
    if (producto.id === null) {
      this.subscribeToSaveResponse(this.productoService.create(producto));
    } else {
      this.subscribeToSaveResponse(this.productoService.update(producto));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IProducto | null>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving.set(false);
  }

  protected updateForm(producto: IProducto): void {
    this.producto = producto;
    this.productoFormService.resetForm(this.editForm, producto);

    this.categoriasSharedCollection.update(categorias =>
      this.categoriaService.addCategoriaToCollectionIfMissing<ICategoria>(categorias, producto.categoria),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.categoriaService
      .query()
      .pipe(map((res: HttpResponse<ICategoria[]>) => res.body ?? []))
      .pipe(
        map((categorias: ICategoria[]) =>
          this.categoriaService.addCategoriaToCollectionIfMissing<ICategoria>(categorias, this.producto?.categoria),
        ),
      )
      .subscribe((categorias: ICategoria[]) => this.categoriasSharedCollection.set(categorias));
  }
}
