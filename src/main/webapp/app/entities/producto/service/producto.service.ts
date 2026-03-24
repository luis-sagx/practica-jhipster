import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { isPresent } from 'app/core/util/operators';
import { IProducto, NewProducto } from '../producto.model';

export type PartialUpdateProducto = Partial<IProducto> & Pick<IProducto, 'id'>;

@Injectable()
export class ProductosService {
  readonly productosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly productosResource = httpResource<IProducto[]>(() => {
    const params = this.productosParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of producto that have been fetched. It is updated when the productosResource emits a new value.
   * In case of error while fetching the productos, the signal is set to an empty array.
   */
  readonly productos = computed(() => (this.productosResource.hasValue() ? this.productosResource.value() : []));
  protected readonly applicationConfigService = inject(ApplicationConfigService);
  protected readonly resourceUrl = this.applicationConfigService.getEndpointFor('api/productos');
}

@Injectable({ providedIn: 'root' })
export class ProductoService extends ProductosService {
  protected readonly http = inject(HttpClient);

  create(producto: NewProducto): Observable<IProducto> {
    return this.http.post<IProducto>(this.resourceUrl, producto);
  }

  update(producto: IProducto): Observable<IProducto> {
    return this.http.put<IProducto>(`${this.resourceUrl}/${encodeURIComponent(this.getProductoIdentifier(producto))}`, producto);
  }

  partialUpdate(producto: PartialUpdateProducto): Observable<IProducto> {
    return this.http.patch<IProducto>(`${this.resourceUrl}/${encodeURIComponent(this.getProductoIdentifier(producto))}`, producto);
  }

  find(id: number): Observable<IProducto> {
    return this.http.get<IProducto>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IProducto[]>> {
    const options = createRequestOption(req);
    return this.http.get<IProducto[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getProductoIdentifier(producto: Pick<IProducto, 'id'>): number {
    return producto.id;
  }

  compareProducto(o1: Pick<IProducto, 'id'> | null, o2: Pick<IProducto, 'id'> | null): boolean {
    return o1 && o2 ? this.getProductoIdentifier(o1) === this.getProductoIdentifier(o2) : o1 === o2;
  }

  addProductoToCollectionIfMissing<Type extends Pick<IProducto, 'id'>>(
    productoCollection: Type[],
    ...productosToCheck: (Type | null | undefined)[]
  ): Type[] {
    const productos: Type[] = productosToCheck.filter(isPresent);
    if (productos.length > 0) {
      const productoCollectionIdentifiers = productoCollection.map(productoItem => this.getProductoIdentifier(productoItem));
      const productosToAdd = productos.filter(productoItem => {
        const productoIdentifier = this.getProductoIdentifier(productoItem);
        if (productoCollectionIdentifiers.includes(productoIdentifier)) {
          return false;
        }
        productoCollectionIdentifiers.push(productoIdentifier);
        return true;
      });
      return [...productosToAdd, ...productoCollection];
    }
    return productoCollection;
  }
}
