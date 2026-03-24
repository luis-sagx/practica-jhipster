import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { ICategoria, NewCategoria } from '../categoria.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ICategoria for edit and NewCategoriaFormGroupInput for create.
 */
type CategoriaFormGroupInput = ICategoria | PartialWithRequiredKeyOf<NewCategoria>;

type CategoriaFormDefaults = Pick<NewCategoria, 'id' | 'activo'>;

type CategoriaFormGroupContent = {
  id: FormControl<ICategoria['id'] | NewCategoria['id']>;
  nombre: FormControl<ICategoria['nombre']>;
  descripcion: FormControl<ICategoria['descripcion']>;
  icono: FormControl<ICategoria['icono']>;
  activo: FormControl<ICategoria['activo']>;
};

export type CategoriaFormGroup = FormGroup<CategoriaFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class CategoriaFormService {
  createCategoriaFormGroup(categoria?: CategoriaFormGroupInput): CategoriaFormGroup {
    const categoriaRawValue = {
      ...this.getFormDefaults(),
      ...(categoria ?? { id: null }),
    };
    return new FormGroup<CategoriaFormGroupContent>({
      id: new FormControl(
        { value: categoriaRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nombre: new FormControl(categoriaRawValue.nombre, {
        validators: [Validators.required, Validators.minLength(2), Validators.maxLength(50)],
      }),
      descripcion: new FormControl(categoriaRawValue.descripcion, {
        validators: [Validators.maxLength(200)],
      }),
      icono: new FormControl(categoriaRawValue.icono, {
        validators: [Validators.maxLength(50)],
      }),
      activo: new FormControl(categoriaRawValue.activo),
    });
  }

  getCategoria(form: CategoriaFormGroup): ICategoria | NewCategoria {
    return form.getRawValue() as ICategoria | NewCategoria;
  }

  resetForm(form: CategoriaFormGroup, categoria: CategoriaFormGroupInput): void {
    const categoriaRawValue = { ...this.getFormDefaults(), ...categoria };
    form.reset({
      ...categoriaRawValue,
      id: { value: categoriaRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): CategoriaFormDefaults {
    return {
      id: null,
      activo: false,
    };
  }
}
