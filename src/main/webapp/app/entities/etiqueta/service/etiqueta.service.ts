import { HttpClient, HttpResponse, httpResource } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';

import { Observable } from 'rxjs';

import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { isPresent } from 'app/core/util/operators';
import { IEtiqueta, NewEtiqueta } from '../etiqueta.model';

export type PartialUpdateEtiqueta = Partial<IEtiqueta> & Pick<IEtiqueta, 'id'>;

@Injectable()
export class EtiquetasService {
  readonly etiquetasParams = signal<Record<string, string | number | boolean | readonly (string | number | boolean)[]> | undefined>(
    undefined,
  );
  readonly etiquetasResource = httpResource<IEtiqueta[]>(() => {
    const params = this.etiquetasParams();
    if (!params) {
      return undefined;
    }
    return { url: this.resourceUrl, params };
  });
  /**
   * This signal holds the list of etiqueta that have been fetched. It is updated when the etiquetasResource emits a new value.
   * In case of error while fetching the etiquetas, the signal is set to an empty array.
   */
  readonly etiquetas = computed(() => (this.etiquetasResource.hasValue() ? this.etiquetasResource.value() : []));
  protected readonly applicationConfigService = inject(ApplicationConfigService);
  protected readonly resourceUrl = this.applicationConfigService.getEndpointFor('api/etiquetas');
}

@Injectable({ providedIn: 'root' })
export class EtiquetaService extends EtiquetasService {
  protected readonly http = inject(HttpClient);

  create(etiqueta: NewEtiqueta): Observable<IEtiqueta> {
    return this.http.post<IEtiqueta>(this.resourceUrl, etiqueta);
  }

  update(etiqueta: IEtiqueta): Observable<IEtiqueta> {
    return this.http.put<IEtiqueta>(`${this.resourceUrl}/${encodeURIComponent(this.getEtiquetaIdentifier(etiqueta))}`, etiqueta);
  }

  partialUpdate(etiqueta: PartialUpdateEtiqueta): Observable<IEtiqueta> {
    return this.http.patch<IEtiqueta>(`${this.resourceUrl}/${encodeURIComponent(this.getEtiquetaIdentifier(etiqueta))}`, etiqueta);
  }

  find(id: number): Observable<IEtiqueta> {
    return this.http.get<IEtiqueta>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  query(req?: any): Observable<HttpResponse<IEtiqueta[]>> {
    const options = createRequestOption(req);
    return this.http.get<IEtiqueta[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<undefined> {
    return this.http.delete<undefined>(`${this.resourceUrl}/${encodeURIComponent(id)}`);
  }

  getEtiquetaIdentifier(etiqueta: Pick<IEtiqueta, 'id'>): number {
    return etiqueta.id;
  }

  compareEtiqueta(o1: Pick<IEtiqueta, 'id'> | null, o2: Pick<IEtiqueta, 'id'> | null): boolean {
    return o1 && o2 ? this.getEtiquetaIdentifier(o1) === this.getEtiquetaIdentifier(o2) : o1 === o2;
  }

  addEtiquetaToCollectionIfMissing<Type extends Pick<IEtiqueta, 'id'>>(
    etiquetaCollection: Type[],
    ...etiquetasToCheck: (Type | null | undefined)[]
  ): Type[] {
    const etiquetas: Type[] = etiquetasToCheck.filter(isPresent);
    if (etiquetas.length > 0) {
      const etiquetaCollectionIdentifiers = etiquetaCollection.map(etiquetaItem => this.getEtiquetaIdentifier(etiquetaItem));
      const etiquetasToAdd = etiquetas.filter(etiquetaItem => {
        const etiquetaIdentifier = this.getEtiquetaIdentifier(etiquetaItem);
        if (etiquetaCollectionIdentifiers.includes(etiquetaIdentifier)) {
          return false;
        }
        etiquetaCollectionIdentifiers.push(etiquetaIdentifier);
        return true;
      });
      return [...etiquetasToAdd, ...etiquetaCollection];
    }
    return etiquetaCollection;
  }
}
