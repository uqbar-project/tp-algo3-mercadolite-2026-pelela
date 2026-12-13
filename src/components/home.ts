import type { Producto } from '../domain/producto'
import {
  type CriterioOrdenamientoProductos,
  productoRepository,
  todasLasCategorias,
} from '../repository/producto-repository'

export class Home {
  categorias: string[] = [todasLasCategorias]
  categoria: string = todasLasCategorias
  textoBusqueda = ''

  ordenamiento: CriterioOrdenamientoProductos = 'precio'

  productos: Producto[] = []

  get cantidadProductos(): string {
    const cantidadProductos = this.productos.length
    return cantidadProductos === 1 ? '1 producto' : `${cantidadProductos} productos`
  }

  async initialize() {
    this.categorias = [todasLasCategorias, ...(await productoRepository.getCategorias())]
    await this.filtrarProductos()
  }

  // Devuelve la función ya bindeada a este Home: si se pasa el método
  // filtrarProductos por prop, el hijo lo invoca con su propio `this`.
  get buscar() {
    return () => this.filtrarProductos()
  }

  async filtrarProductos() {
    this.productos = await productoRepository.getProductos({
      texto: this.textoBusqueda,
      categoria: this.categoria,
      ordenamiento: this.ordenamiento,
    })
  }
}
