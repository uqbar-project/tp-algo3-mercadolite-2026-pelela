import { Pedido } from '../domain/pedido'
import type { Producto } from '../domain/producto'

class UsuarioService {
  usuario: string = ''
  pedido!: Pedido
  pedidos: Pedido[] = []

  login(usuario: string) {
    this.usuario = usuario
  }

  logout() {
    this.usuario = ''
  }

  pedir(cantidad: number, producto: Producto) {
    this.pedido = new Pedido(cantidad, producto)
  }

  confirmarPedido(pedido: Pedido) {
    this.pedidos.push(pedido)
  }
}

export const usuarioService = new UsuarioService()
