import type { Pedido } from '../domain/pedido'
import { productoRepository } from '../repository/producto-repository'
import { usuarioService } from '../services/usuario-service'

export class MisPedidos {
  textoBusqueda = ''
  pedidos: Pedido[] = []

  async initialize() {
    const pedido = usuarioService.pedir(1, productoRepository.productos[1])
    usuarioService.confirmarPedido(pedido)
    pedido.estado = 'Pendiente'
    await this.filtrarMisProductos()
  }

  async filtrarMisProductos() {
    this.pedidos = await productoRepository.getMisPedidos({
      texto: this.textoBusqueda,
    })
  }

  get cantidadPedidos() {
    return `${this.pedidos.length} pedidos`
  }

  get buscar() {
    return () => this.filtrarMisProductos()
  }
}
