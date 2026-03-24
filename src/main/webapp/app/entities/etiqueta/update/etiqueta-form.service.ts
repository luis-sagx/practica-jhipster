import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IEtiqueta, NewEtiqueta } from '../etiqueta.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IEtiqueta for edit and NewEtiquetaFormGroupInput for create.
 */
type EtiquetaFormGroupInput = IEtiqueta | PartialWithRequiredKeyOf<NewEtiqueta>;

type EtiquetaFormDefaults = Pick<NewEtiqueta, 'id' | 'productos'>;

type EtiquetaFormGroupContent = {
  id: FormControl<IEtiqueta['id'] | NewEtiqueta['id']>;
  nombre: FormControl<IEtiqueta['nombre']>;
  color: FormControl<IEtiqueta['color']>;
  productos: FormControl<IEtiqueta['productos']>;
};

export type EtiquetaFormGroup = FormGroup<EtiquetaFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class EtiquetaFormService {
  createEtiquetaFormGroup(etiqueta?: EtiquetaFormGroupInput): EtiquetaFormGroup {
    const etiquetaRawValue = {
      ...this.getFormDefaults(),
      ...(etiqueta ?? { id: null }),
    };
    return new FormGroup<EtiquetaFormGroupContent>({
      id: new FormControl(
        { value: etiquetaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nombre: new FormControl(etiquetaRawValue.nombre, {
        validators: [Validators.required, Validators.minLength(2), Validators.maxLength(30)],
      }),
      color: new FormControl(etiquetaRawValue.color, {
        validators: [Validators.maxLength(10)],
      }),
      productos: new FormControl(etiquetaRawValue.productos ?? []),
    });
  }

  getEtiqueta(form: EtiquetaFormGroup): IEtiqueta | NewEtiqueta {
    return form.getRawValue() as IEtiqueta | NewEtiqueta;
  }

  resetForm(form: EtiquetaFormGroup, etiqueta: EtiquetaFormGroupInput): void {
    const etiquetaRawValue = { ...this.getFormDefaults(), ...etiqueta };
    form.reset({
      ...etiquetaRawValue,
      id: { value: etiquetaRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): EtiquetaFormDefaults {
    return {
      id: null,
      productos: [],
    };
  }
}
