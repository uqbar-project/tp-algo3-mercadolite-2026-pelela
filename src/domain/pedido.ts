import type { Producto } from './producto'

export type MetodoEntrega = 'domicilio' | 'retiro'

export type FieldValidation<T> = {
  field: keyof T
  errorMessage: string
}

export class Pedido {
  nombre = ''
  email = ''
  telefono = ''
  localidad = ''
  direccion = ''
  metodoEntrega: MetodoEntrega = 'domicilio'
  erroresValidacion: FieldValidation<Pedido>[] = []

  constructor(
    public cantidad: number,
    public producto: Producto,
  ) {}

  get total() {
    return this.producto.precio * this.cantidad
  }

  tieneErrores() {
    return this.erroresValidacion.length > 0
  }

  hasErrors(field: keyof Pedido): boolean {
    return this.erroresValidacion.some((_) => _.field === field)
  }

  errorsFrom(field: string) {
    return this.erroresValidacion
      .filter((_) => _.field === field)
      .map((_) => _.errorMessage)
      .join('. ')
  }

  validar() {
    this.erroresValidacion.length = 0
    this.validarCampo(
      () => !this.nombre || this.nombre.trim() === '',
      'nombre',
      'Debe ingresar nombre',
    )
    this.validarCampo(
      () => (!this.direccion || this.direccion.trim() === '') && this.metodoEntrega === 'domicilio',
      'direccion',
      'Debe ingresar dirección si el método de entrega es el envío a domicilio',
    )
  }

  validarCampo(fnValidacion: () => boolean, field: keyof Pedido, errorMessage: string) {
    if (fnValidacion()) {
      this.erroresValidacion.push({ field, errorMessage })
    }
  }
}
