import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert } from 'app/shared/alert/alert';
import { AlertError } from 'app/shared/alert/alert-error';
import { IProducto } from '../producto.model';

@Component({
  selector: 'jhi-producto-detail',
  templateUrl: './producto-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, RouterLink],
})
export class ProductoDetail {
  readonly producto = input<IProducto | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
