import type { Pedido } from '../../domain/pedido'
import { formatearDinero } from '../helpers'

export class PedidoCard {
  pedido!: Pedido

  get totalPedido() {
    return formatearDinero(this.pedido.total)
  }

  cancelar() {
    this.pedido.cancelar()
  }
}
