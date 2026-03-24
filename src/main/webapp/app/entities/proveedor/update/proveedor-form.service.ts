import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IProveedor, NewProveedor } from '../proveedor.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IProveedor for edit and NewProveedorFormGroupInput for create.
 */
type ProveedorFormGroupInput = IProveedor | PartialWithRequiredKeyOf<NewProveedor>;

type ProveedorFormDefaults = Pick<NewProveedor, 'id' | 'activo'>;

type ProveedorFormGroupContent = {
  id: FormControl<IProveedor['id'] | NewProveedor['id']>;
  nombre: FormControl<IProveedor['nombre']>;
  contacto: FormControl<IProveedor['contacto']>;
  email: FormControl<IProveedor['email']>;
  telefono: FormControl<IProveedor['telefono']>;
  direccion: FormControl<IProveedor['direccion']>;
  tipo: FormControl<IProveedor['tipo']>;
  activo: FormControl<IProveedor['activo']>;
};

export type ProveedorFormGroup = FormGroup<ProveedorFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class ProveedorFormService {
  createProveedorFormGroup(proveedor?: ProveedorFormGroupInput): ProveedorFormGroup {
    const proveedorRawValue = {
      ...this.getFormDefaults(),
      ...(proveedor ?? { id: null }),
    };
    return new FormGroup<ProveedorFormGroupContent>({
      id: new FormControl(
        { value: proveedorRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nombre: new FormControl(proveedorRawValue.nombre, {
        validators: [Validators.required, Validators.minLength(2), Validators.maxLength(100)],
      }),
      contacto: new FormControl(proveedorRawValue.contacto, {
        validators: [Validators.maxLength(100)],
      }),
      email: new FormControl(proveedorRawValue.email, {
        validators: [
          Validators.maxLength(100),
          Validators.pattern('^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$'), // NOSONAR
        ],
      }),
      telefono: new FormControl(proveedorRawValue.telefono, {
        validators: [Validators.maxLength(20)],
      }),
      direccion: new FormControl(proveedorRawValue.direccion, {
        validators: [Validators.maxLength(300)],
      }),
      tipo: new FormControl(proveedorRawValue.tipo, {
        validators: [Validators.required],
      }),
      activo: new FormControl(proveedorRawValue.activo),
    });
  }

  getProveedor(form: ProveedorFormGroup): IProveedor | NewProveedor {
    return form.getRawValue() as IProveedor | NewProveedor;
  }

  resetForm(form: ProveedorFormGroup, proveedor: ProveedorFormGroupInput): void {
    const proveedorRawValue = { ...this.getFormDefaults(), ...proveedor };
    form.reset({
      ...proveedorRawValue,
      id: { value: proveedorRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): ProveedorFormDefaults {
    return {
      id: null,
      activo: false,
    };
  }
}
