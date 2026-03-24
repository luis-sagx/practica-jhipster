import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IProducto, NewProducto } from '../producto.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IProducto for edit and NewProductoFormGroupInput for create.
 */
type ProductoFormGroupInput = IProducto | PartialWithRequiredKeyOf<NewProducto>;

type ProductoFormDefaults = Pick<NewProducto, 'id' | 'activo'>;

type ProductoFormGroupContent = {
  id: FormControl<IProducto['id'] | NewProducto['id']>;
  nombre: FormControl<IProducto['nombre']>;
  descripcion: FormControl<IProducto['descripcion']>;
  precio: FormControl<IProducto['precio']>;
  stock: FormControl<IProducto['stock']>;
  activo: FormControl<IProducto['activo']>;
  categoria: FormControl<IProducto['categoria']>;
};

export type ProductoFormGroup = FormGroup<ProductoFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class ProductoFormService {
  createProductoFormGroup(producto?: ProductoFormGroupInput): ProductoFormGroup {
    const productoRawValue = {
      ...this.getFormDefaults(),
      ...(producto ?? { id: null }),
    };
    return new FormGroup<ProductoFormGroupContent>({
      id: new FormControl(
        { value: productoRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      nombre: new FormControl(productoRawValue.nombre, {
        validators: [Validators.required, Validators.minLength(2), Validators.maxLength(100)],
      }),
      descripcion: new FormControl(productoRawValue.descripcion, {
        validators: [Validators.maxLength(500)],
      }),
      precio: new FormControl(productoRawValue.precio, {
        validators: [Validators.required, Validators.min(0)],
      }),
      stock: new FormControl(productoRawValue.stock, {
        validators: [Validators.required, Validators.min(0)],
      }),
      activo: new FormControl(productoRawValue.activo),
      categoria: new FormControl(productoRawValue.categoria, {
        validators: [Validators.required],
      }),
    });
  }

  getProducto(form: ProductoFormGroup): IProducto | NewProducto {
    return form.getRawValue() as IProducto | NewProducto;
  }

  resetForm(form: ProductoFormGroup, producto: ProductoFormGroupInput): void {
    const productoRawValue = { ...this.getFormDefaults(), ...producto };
    form.reset({
      ...productoRawValue,
      id: { value: productoRawValue.id, disabled: true },
    });
  }

  private getFormDefaults(): ProductoFormDefaults {
    return {
      id: null,
      activo: false,
    };
  }
}
