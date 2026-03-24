import { HttpResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { IProducto } from 'app/entities/producto/producto.model';
import { ProductoService } from 'app/entities/producto/service/producto.service';
import { AlertError } from 'app/shared/alert/alert-error';
import { IEtiqueta } from '../etiqueta.model';
import { EtiquetaService } from '../service/etiqueta.service';

import { EtiquetaFormGroup, EtiquetaFormService } from './etiqueta-form.service';

@Component({
  selector: 'jhi-etiqueta-update',
  templateUrl: './etiqueta-update.html',
  imports: [FontAwesomeModule, AlertError, ReactiveFormsModule],
})
export class EtiquetaUpdate implements OnInit {
  readonly isSaving = signal(false);
  etiqueta: IEtiqueta | null = null;

  productosSharedCollection = signal<IProducto[]>([]);

  protected etiquetaService = inject(EtiquetaService);
  protected etiquetaFormService = inject(EtiquetaFormService);
  protected productoService = inject(ProductoService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: EtiquetaFormGroup = this.etiquetaFormService.createEtiquetaFormGroup();

  compareProducto = (o1: IProducto | null, o2: IProducto | null): boolean => this.productoService.compareProducto(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ etiqueta }) => {
      this.etiqueta = etiqueta;
      if (etiqueta) {
        this.updateForm(etiqueta);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    globalThis.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const etiqueta = this.etiquetaFormService.getEtiqueta(this.editForm);
    if (etiqueta.id === null) {
      this.subscribeToSaveResponse(this.etiquetaService.create(etiqueta));
    } else {
      this.subscribeToSaveResponse(this.etiquetaService.update(etiqueta));
    }
  }

  protected subscribeToSaveResponse(result: Observable<IEtiqueta | null>): void {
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

  protected updateForm(etiqueta: IEtiqueta): void {
    this.etiqueta = etiqueta;
    this.etiquetaFormService.resetForm(this.editForm, etiqueta);

    this.productosSharedCollection.update(productos =>
      this.productoService.addProductoToCollectionIfMissing<IProducto>(productos, ...(etiqueta.productos ?? [])),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.productoService
      .query()
      .pipe(map((res: HttpResponse<IProducto[]>) => res.body ?? []))
      .pipe(
        map((productos: IProducto[]) =>
          this.productoService.addProductoToCollectionIfMissing<IProducto>(productos, ...(this.etiqueta?.productos ?? [])),
        ),
      )
      .subscribe((productos: IProducto[]) => this.productosSharedCollection.set(productos));
  }
}
