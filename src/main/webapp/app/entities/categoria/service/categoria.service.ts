import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { isPresent } from 'app/core/util/operators';
import { ICategoria, NewCategoria } from '../categoria.model';

export type PartialUpdateCategoria = Partial<ICategoria> & Pick<ICategoria, 'id'>;

@Injectable()
export class CategoriasService {
  readonly categoriasParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly categoriasResource = httpResource<ICategoria[]>(() => {
    const params = this.categoriasParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of categoria that have been fetched. It is updated when the categoriasResource emits a new value.
   * In case of error while fetching the categorias, the signal is set to an empty array.
   */
  readonly categorias = computed(() => (this.categoriasResource.hasValue() ? this.categoriasResource.value() : []));
  protected readonly applicationConfigService = inject(ApplicationConfigService);
  protected readonly resourceUrl = this.applicationConfigService.getEndpointFor('api/categorias');
}

@Injectable({ providedIn: 'root' })
export class CategoriaService extends CategoriasService {
  protected readonly http = inject(HttpClient);

  create(categoria: NewCategoria): Observable<ICategoria> {
    return this.http.post<ICategoria>(this.resourceUrl, categoria);
  }

  update(categoria: ICategoria): Observable<ICategoria> {
    return this.http.put<ICategoria>(`${this.resourceUrl}/${encodeURIComponent(this.getCategoriaIdentifier(categoria))}`, categoria);
  }

  partialUpdate(categoria: PartialUpdateCategoria): Observable<ICategoria> {
    return this.http.patch<ICategoria>(`${this.resourceUrl}/${encodeURIComponent(this.getCategoriaIdentifier(categoria))}`, categoria);
  }

  find(id: number): Observable<ICategoria> {
    return this.http.get<ICategoria>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<ICategoria[]>> {
    const options = createRequestOption(req);
    return this.http.get<ICategoria[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getCategoriaIdentifier(categoria: Pick<ICategoria, 'id'>): number {
    return categoria.id;
  }

  compareCategoria(o1: Pick<ICategoria, 'id'> | null, o2: Pick<ICategoria, 'id'> | null): boolean {
    return o1 && o2 ? this.getCategoriaIdentifier(o1) === this.getCategoriaIdentifier(o2) : o1 === o2;
  }

  addCategoriaToCollectionIfMissing<Type extends Pick<ICategoria, 'id'>>(
    categoriaCollection: Type[],
    ...categoriasToCheck: (Type | null | undefined)[]
  ): Type[] {
    const categorias: Type[] = categoriasToCheck.filter(isPresent);
    if (categorias.length > 0) {
      const categoriaCollectionIdentifiers = categoriaCollection.map(categoriaItem => this.getCategoriaIdentifier(categoriaItem));
      const categoriasToAdd = categorias.filter(categoriaItem => {
        const categoriaIdentifier = this.getCategoriaIdentifier(categoriaItem);
        if (categoriaCollectionIdentifiers.includes(categoriaIdentifier)) {
          return false;
        }
        categoriaCollectionIdentifiers.push(categoriaIdentifier);
        return true;
      });
      return [...categoriasToAdd, ...categoriaCollection];
    }
    return categoriaCollection;
  }
}
