import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert } from 'app/shared/alert/alert';
import { AlertError } from 'app/shared/alert/alert-error';
import { IProveedor } from '../proveedor.model';

@Component({
  selector: 'jhi-proveedor-detail',
  templateUrl: './proveedor-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, RouterLink],
})
export class ProveedorDetail {
  readonly proveedor = input<IProveedor | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
