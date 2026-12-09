import { router } from 'pelelajs'
import type { Producto } from '../../domain/producto'
import { formatearDinero } from '../helpers'

export class ProductoCard {
  producto!: Producto

  get imagen(): string {
    return this.producto.imagenes[0] ?? ''
  }

  get disponibles(): string {
    const disponibles = this.producto.stock
    return disponibles < 15 ? `¡Últimas ${disponibles} unidades!` : `${disponibles} disponibles`
  }

  get precioFormateado(): string {
    return formatearDinero(this.producto.precio)
  }

  verDetalle() {
    router.navigateTo(`/detalle-producto/${this.producto.id}`)
  }
}
