import { router } from 'pelelajs'
import type { Producto, Valoracion } from '../domain/producto'
import { productoRepository } from '../repository/producto-repository'
import { usuarioService } from '../services/usuario-service'
import { formatearDinero, formatearNumero } from './helpers'

export class DetalleProducto {
  producto?: Producto
  imagen!: string
  cantidad = 0

  async initialize() {
    const { id } = router.urlParameters()
    this.producto = await productoRepository.getProducto(Number(id))
    this.imagen = this.producto.imagenes[0] ?? ''
    this.cantidad = this.producto.cantidadMinimaPedido
  }

  get precioFormateado(): string {
    return this.producto ? formatearDinero(this.producto.precio) : ''
  }

  get imagenes() {
    if (!this.producto) return []
    return this.producto.imagenes
  }

  get descuento(): string {
    if (!this.producto) return ''
    const descuento = this.producto.descuentoPorcentaje
    return descuento > 0 ? `${descuento * -1}%` : ''
  }

  get precioNormal(): string {
    if (!this.producto) return ''
    return formatearDinero(this.producto.precioNormal)
  }

  get stockDisponible(): string {
    if (!this.producto) return ''
    const stock = this.producto.stock
    return stock > 0 ? `En stock - ${stock} disponibles` : 'Sin stock'
  }

  get sku(): string {
    return this.producto ? `SKU: ${this.producto.sku}` : ''
  }

  get disponibilidad(): string {
    if (!this.producto) return ''
    const semanas = this.producto.semanasDisponibilidad
    if (semanas === 0) return 'Disponible ahora'
    return `Llega en ${semanas} ${semanas === 1 ? 'semana' : 'semanas'}`
  }

  get devoluciones(): string {
    if (!this.producto) return ''
    return this.producto.tieneDevolucion ? 'Con devoluciones' : 'Sin devoluciones'
  }

  get descripcionProducto(): string {
    if (!this.producto) return ''
    return this.producto.descripcion
  }

  get pedidoMinimo(): string {
    return this.producto ? `Pedido minimo: ${this.producto.cantidadMinimaPedido} unidades` : ''
  }

  get resenias(): Valoracion[] {
    return this.producto ? this.producto.valoraciones : []
  }

  get promedioValoraciones() {
    const promedio = this.producto?.promedioValoraciones
    return promedio === undefined ? 'Sin valoraciones' : formatearNumero(promedio)
  }

  seleccionarImagen({ image }: { image: string }) {
    this.imagen = image
  }

  bajarCantidad() {
    this.cantidad--
  }

  subirCantidad() {
    this.cantidad++
  }

  hacerPedido() {
    usuarioService.pedir(this.cantidad, this.producto!)
    router.navigateTo('/pedido')
  }
}
