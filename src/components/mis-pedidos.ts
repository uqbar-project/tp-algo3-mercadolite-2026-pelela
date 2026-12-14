import { router } from 'pelelajs'
import type { Pedido } from '../domain/pedido'
import { productoRepository } from '../repository/producto-repository'

export class MisPedidos {
  textoBusqueda = ''
  pedidos: Pedido[] = []

  async initialize() {
    await this.filtrarMisProductos()
  }

  async filtrarMisProductos() {
    this.pedidos = await productoRepository.getMisPedidos({
      texto: this.textoBusqueda,
    })
  }

  get hayPedidos() {
    console.info('xx', this.pedidos.length)
    return this.pedidos.length > 0
  }

  get noHayPedidos() {
    return !this.hayPedidos
  }

  get cantidadPedidos() {
    return `${this.pedidos.length} pedidos`
  }

  get buscar() {
    return () => this.filtrarMisProductos()
  }

  explorarCatalogo() {
    router.navigateTo('/home')
  }
}
