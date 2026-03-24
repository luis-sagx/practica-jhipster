import { HttpResponse } from '@angular/common/http';
import { Component, ElementRef, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgbInputDatepicker } from '@ng-bootstrap/ng-bootstrap/datepicker';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { ICategoria } from 'app/entities/categoria/categoria.model';
import { CategoriaService } from 'app/entities/categoria/service/categoria.service';
import { EstadoProducto } from 'app/entities/enumerations/estado-producto.model';
import { IEtiqueta } from 'app/entities/etiqueta/etiqueta.model';
import { EtiquetaService } from 'app/entities/etiqueta/service/etiqueta.service';
import { IProveedor } from 'app/entities/proveedor/proveedor.model';
import { ProveedorService } from 'app/entities/proveedor/service/proveedor.service';
import { AlertError } from 'app/shared/alert/alert-error';

import { IProducto } from '../producto.model';
import { ProductoFormService, ProductoFormGroup } from './producto-form.service';
import { ProductoService } from '../service/producto.service';
import { AlertErrorModel } from 'app/shared/alert/alert-error.model';

@Component({
  selector: 'jhi-producto-update',
  templateUrl: './producto-update.html',
  imports: [FontAwesomeModule, AlertError, ReactiveFormsModule, NgbInputDatepicker],
})
export class ProductoUpdate implements OnInit {
  readonly isSaving = signal(false);
  producto: IProducto | null = null;
  estadoProductoValues = Object.keys(EstadoProducto);

  categoriasSharedCollection = signal<ICategoria[]>([]);
  proveedorsSharedCollection = signal<IProveedor[]>([]);
  etiquetasSharedCollection = signal<IEtiqueta[]>([]);

  protected dataUtils = inject(DataUtils);
  protected eventManager = inject(EventManager);
  protected productoService = inject(ProductoService);
  protected productoFormService = inject(ProductoFormService);
  protected categoriaService = inject(CategoriaService);
  protected proveedorService = inject(ProveedorService);
  protected etiquetaService = inject(EtiquetaService);
  protected elementRef = inject(ElementRef);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: ProductoFormGroup = this.productoFormService.createProductoFormGroup();

  compareCategoria = (o1: ICategoria | null, o2: ICategoria | null): boolean => this.categoriaService.compareCategoria(o1, o2);

  compareProveedor = (o1: IProveedor | null, o2: IProveedor | null): boolean => this.proveedorService.compareProveedor(o1, o2);

  compareEtiqueta = (o1: IEtiqueta | null, o2: IEtiqueta | null): boolean => this.etiquetaService.compareEtiqueta(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ producto }) => {
      this.producto = producto;
      if (producto) {
        this.updateForm(producto);
      }

      this.loadRelationshipsOptions();
    });
  }

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  setFileData(event: Event, field: string, isImage: boolean): void {
    this.dataUtils.loadFileToForm(event, this.editForm, field, isImage).subscribe({
      error: (err: FileLoadError) =>
        this.eventManager.broadcast(new EventWithContent<AlertErrorModel>('jhipsterEjmApp.error', { message: err.message })),
    });
  }

  clearInputImage(field: string, fieldContentType: string, idInput: string): void {
    this.editForm.patchValue({
      [field]: null,
      [fieldContentType]: null,
    });
    if (idInput && this.elementRef.nativeElement.querySelector(`#${idInput}`)) {
      this.elementRef.nativeElement.querySelector(`#${idInput}`).value = null;
    }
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
    this.proveedorsSharedCollection.update(proveedors =>
      this.proveedorService.addProveedorToCollectionIfMissing<IProveedor>(proveedors, producto.proveedor),
    );
    this.etiquetasSharedCollection.update(etiquetas =>
      this.etiquetaService.addEtiquetaToCollectionIfMissing<IEtiqueta>(etiquetas, ...(producto.etiquetas ?? [])),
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

    this.proveedorService
      .query()
      .pipe(map((res: HttpResponse<IProveedor[]>) => res.body ?? []))
      .pipe(
        map((proveedors: IProveedor[]) =>
          this.proveedorService.addProveedorToCollectionIfMissing<IProveedor>(proveedors, this.producto?.proveedor),
        ),
      )
      .subscribe((proveedors: IProveedor[]) => this.proveedorsSharedCollection.set(proveedors));

    this.etiquetaService
      .query()
      .pipe(map((res: HttpResponse<IEtiqueta[]>) => res.body ?? []))
      .pipe(
        map((etiquetas: IEtiqueta[]) =>
          this.etiquetaService.addEtiquetaToCollectionIfMissing<IEtiqueta>(etiquetas, ...(this.producto?.etiquetas ?? [])),
        ),
      )
      .subscribe((etiquetas: IEtiqueta[]) => this.etiquetasSharedCollection.set(etiquetas));
  }
}
