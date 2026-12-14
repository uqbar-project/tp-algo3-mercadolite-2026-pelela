import { Pedido } from '../domain/pedido'
import type { Producto } from '../domain/producto'

class UsuarioService {
  usuario: string = ''
  pedido: Pedido | undefined = undefined
  pedidos: Pedido[] = []

  login(usuario: string) {
    this.usuario = usuario
  }

  logout() {
    this.usuario = ''
  }

  pedir(cantidad: number, producto: Producto): Pedido {
    this.pedido = new Pedido(cantidad, producto)
    return this.pedido
  }

  confirmarPedido(pedido: Pedido) {
    pedido.confirmar()
    this.pedidos.push(pedido)
  }
}

export const usuarioService = new UsuarioService()
