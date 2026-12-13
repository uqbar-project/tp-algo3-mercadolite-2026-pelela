import { router } from 'pelelajs'
import { type MetodoEntrega, Pedido } from '../domain/pedido'
import type { Producto } from '../domain/producto'
import { productoRepository } from '../repository/producto-repository'
import { usuarioService } from '../services/usuario-service'
import { formatearDinero } from './helpers'

export class HacerPedido {
  pedido: Pedido = usuarioService.pedido ?? new Pedido(5, productoRepository.productos[0])
  producto: Producto = this.pedido.producto
  metodosEntrega = [
    {
      valor: 'domicilio',
      descripcion: 'Entrega a domicilio',
    },
    {
      valor: 'retiro',
      descripcion: 'Retiro en local',
    },
  ]
  metodoEntregaSeleccionado = this.metodosEntrega[0]

  initialize() {
    this.pedido.nombre = usuarioService.usuario
  }

  get detallePrecio() {
    return `Precio unitario ${formatearDinero(this.producto.precio)} · Cantidad ${this.pedido.cantidad}`
  }

  get totalPedido() {
    return formatearDinero(this.pedido.total)
  }

  clasePara(campo: keyof Pedido) {
    return this.pedido.hasErrors(campo) ? 'field-error' : ''
  }

  get nombreClass() {
    return this.clasePara('nombre')
  }

  get direccionClass() {
    return this.clasePara('direccion')
  }

  volver() {
    router.navigateTo('/')
  }

  confirmarPedido() {
    this.pedido.metodoEntrega = this.metodoEntregaSeleccionado.valor as MetodoEntrega
    this.pedido.validar()
    if (!this.pedido.tieneErrores()) {
      usuarioService.confirmarPedido(this.pedido)
      router.navigateTo('/mis-pedidos')
    }
  }
}
