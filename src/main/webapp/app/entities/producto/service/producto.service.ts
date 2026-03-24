import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';

import dayjs from 'dayjs/esm';
import { Observable, map } from 'rxjs';

import { DATE_FORMAT } from 'app/config/input.constants';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { isPresent } from 'app/core/util/operators';
import { IProducto, NewProducto } from '../producto.model';

export type PartialUpdateProducto = Partial<IProducto> & Pick<IProducto, 'id'>;

type RestOf<T extends IProducto | NewProducto> = Omit<T, 'fechaIngreso'> & {
  fechaIngreso?: string | null;
};

export type RestProducto = RestOf<IProducto>;

export type NewRestProducto = RestOf<NewProducto>;

export type PartialUpdateRestProducto = RestOf<PartialUpdateProducto>;

@Injectable()
export class ProductosService {
  readonly productosParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly productosResource = httpResource<RestProducto[]>(() => {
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
  readonly productos = computed(() =>
    (this.productosResource.hasValue() ? this.productosResource.value() : []).map(item => this.convertValueFromServer(item)),
  );
  protected readonly applicationConfigService = inject(ApplicationConfigService);
  protected readonly resourceUrl = this.applicationConfigService.getEndpointFor('api/productos');

  protected convertValueFromServer(restProducto: RestProducto): IProducto {
    return {
      ...restProducto,
      fechaIngreso: restProducto.fechaIngreso ? dayjs(restProducto.fechaIngreso) : undefined,
    };
  }
}

@Injectable({ providedIn: 'root' })
export class ProductoService extends ProductosService {
  protected readonly http = inject(HttpClient);

  create(producto: NewProducto): Observable<IProducto> {
    const copy = this.convertValueFromClient(producto);
    return this.http.post<RestProducto>(this.resourceUrl, copy).pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(producto: IProducto): Observable<IProducto> {
    const copy = this.convertValueFromClient(producto);
    return this.http
      .put<RestProducto>(`${this.resourceUrl}/${encodeURIComponent(this.getProductoIdentifier(producto))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(producto: PartialUpdateProducto): Observable<IProducto> {
    const copy = this.convertValueFromClient(producto);
    return this.http
      .patch<RestProducto>(`${this.resourceUrl}/${encodeURIComponent(this.getProductoIdentifier(producto))}`, copy)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<IProducto> {
    return this.http
      .get<RestProducto>(`${this.resourceUrl}/${encodeURIComponent(id)}`)
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<HttpResponse<IProducto[]>> {
    const options = createRequestOption(req);
    return this.http
      .get<RestProducto[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => res.clone({ body: this.convertResponseArrayFromServer(res.body!) })));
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

  protected convertValueFromClient<T extends IProducto | NewProducto | PartialUpdateProducto>(producto: T): RestOf<T> {
    return {
      ...producto,
      fechaIngreso: producto.fechaIngreso?.format(DATE_FORMAT) ?? null,
    };
  }

  protected convertResponseFromServer(res: RestProducto): IProducto {
    return this.convertValueFromServer(res);
  }

  protected convertResponseArrayFromServer(res: RestProducto[]): IProducto[] {
    return res.map(item => this.convertValueFromServer(item));
  }
}
