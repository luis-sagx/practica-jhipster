import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { Alert } from 'app/shared/alert/alert';
import { AlertError } from 'app/shared/alert/alert-error';
import { ICategoria } from '../categoria.model';

@Component({
  selector: 'jhi-categoria-detail',
  templateUrl: './categoria-detail.html',
  imports: [FontAwesomeModule, Alert, AlertError, RouterLink],
})
export class CategoriaDetail {
  readonly categoria = input<ICategoria | null>(null);

  previousState(): void {
    globalThis.history.back();
  }
}
