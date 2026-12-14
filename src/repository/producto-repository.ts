import type { Pedido } from '../domain/pedido'
import { Producto, Valoracion } from '../domain/producto'
import { usuarioService } from '../services/usuario-service'

const nombresInventados = [
  'Luna Maren',
  'Tadeo Brisal',
  'Nora Veldan',
  'Gael Sorelli',
  'Mila Orvani',
  'Ivo Caldern',
  'Zaira Lumer',
  'Breno Salvat',
  'Uma Delmar',
  'Ciro Navelle',
]

const comentariosInventados = [
  'Cumple con lo que esperaba y tiene buena calidad.',
  'Me gustó mucho, llegó en buen estado.',
  'Buena relación entre precio y calidad.',
  'El producto se siente resistente y bien hecho.',
  'Lo volvería a comprar.',
  'Está bien, aunque esperaba un poco más.',
  'Excelente experiencia, muy recomendable.',
  'Tal cual la descripción, todo perfecto.',
  'Funciona muy bien y es fácil de usar.',
  'Buena compra, llegó rápido.',
]

function conValoracionesAleatorias(producto: Producto, cantidad: number): Producto {
  producto.valoraciones = Array.from(
    { length: cantidad },
    () =>
      new Valoracion(
        new Date(),
        comentariosInventados[Math.floor(Math.random() * comentariosInventados.length)],
        Math.floor(Math.random() * 5) + 1,
        nombresInventados[Math.floor(Math.random() * nombresInventados.length)],
      ),
  )
  return producto
}

export type CriterioOrdenamientoProductos = 'precio' | 'nombre'

export type BusquedaProductos = {
  texto: string
  categoria: string
  ordenamiento?: CriterioOrdenamientoProductos
}

export const todasLasCategorias = 'Todas'

class ProductoRepository {
  productos: Producto[] = []

  constructor() {
    this.productos = [
      conValoracionesAleatorias(
        new Producto(
          'Smartphone',
          500,
          'Electrónica',
          15,
          'Un smartphone de última generación',
          [
            '/images/smartphone.jpg',
            '/images/smartphone-2.jpg',
            '/images/smartphone-3.jpg',
            '/images/smartphone-4.jpg',
          ],
          10,
          'ELE-SMA-001',
          0,
          true,
          1,
        ),
        3,
      ),
      conValoracionesAleatorias(
        new Producto(
          'Camiseta',
          20,
          'Ropa',
          50,
          'Camiseta clásica de algodón 100% peinado, corte regular y cuello redondo',
          [
            '/images/camiseta.jpg',
            '/images/camiseta-2.jpg',
            '/images/camiseta-3.jpg',
            '/images/camiseta-4.jpg',
          ],
          0,
          'ROP-CAM-002',
          1,
          true,
          5,
        ),
        2,
      ),
      conValoracionesAleatorias(
        new Producto(
          'Sofá',
          300,
          'Hogar',
          10,
          'Sofá tapizado de dos cuerpos con estructura de madera y almohadones de alta densidad',
          ['/images/sofa.jpg', '/images/sofa-2.jpg', '/images/sofa-3.jpg', '/images/sofa-4.jpg'],
          15,
          'HOG-SOF-003',
          2,
          false,
          1,
        ),
        0,
      ),
      conValoracionesAleatorias(
        new Producto(
          'Bicicleta',
          150,
          'Deportes',
          25,
          'Bicicleta urbana rodado 28 con cuadro liviano y frenos de precisión',
          [
            '/images/bicicleta.jpg',
            '/images/bicicleta-2.jpg',
            '/images/bicicleta-3.jpg',
            '/images/bicicleta-4.jpg',
          ],
          0,
          'DEP-BIC-004',
        ),
        4,
      ),
      conValoracionesAleatorias(
        new Producto(
          'Auriculares Bluetooth',
          80,
          'Electrónica',
          30,
          'Auriculares inalámbricos con cancelación de ruido y estuche de carga',
          [
            '/images/auriculares-1.jpg',
            '/images/auriculares-2.jpg',
            '/images/auriculares-3.jpg',
            '/images/auriculares-4.jpg',
          ],
          20,
          'ELE-AUR-005',
          1,
        ),
        3,
      ),
      conValoracionesAleatorias(
        new Producto(
          'Buzo de algodón',
          45,
          'Ropa',
          20,
          'Buzo de algodón suave con capucha y bolsillo frontal',
          ['/images/buzo-1.jpg', '/images/buzo-2.jpg', '/images/buzo-3.jpg', '/images/buzo-4.jpg'],
          0,
          'ROP-BUZ-006',
        ),
        2,
      ),
      conValoracionesAleatorias(
        new Producto(
          'Lámpara de escritorio LED',
          60,
          'Hogar',
          18,
          'Lámpara LED regulable con brazo articulado',
          [
            '/images/lampara-1.jpg',
            '/images/lampara-2.jpg',
            '/images/lampara-3.jpg',
            '/images/lampara-4.jpg',
          ],
          10,
          'HOG-LAM-007',
          1,
          false,
          1,
        ),
        4,
      ),
    ]
  }

  async getProductos({
    texto = '',
    categoria,
    ordenamiento,
  }: BusquedaProductos): Promise<Producto[]> {
    return this.productos
      .filter(
        (producto) =>
          (categoria === 'Todas' || producto.categoria === categoria) &&
          (texto === '' || producto.nombre.toLowerCase().includes(texto.toLowerCase())),
      )
      .sort((a, b) => {
        if (ordenamiento === 'precio') {
          return a.precio - b.precio
        } else if (ordenamiento === 'nombre') {
          return a.nombre.localeCompare(b.nombre)
        }
        return 0
      })
  }

  async getMisPedidos({ texto }: { texto: string }): Promise<Pedido[]> {
    console.info(usuarioService.pedidos)
    return usuarioService.pedidos.filter(
      (pedido) =>
        (texto || '') === '' || pedido.producto.nombre.toLowerCase().includes(texto.toLowerCase()),
    )
  }

  async getProducto(id: number): Promise<Producto> {
    const productoEncontrado = this.productos.find((producto) => producto.id === id)
    if (!productoEncontrado) {
      throw new Error(`Producto con id ${id} no encontrado`)
    }
    return productoEncontrado
  }

  async getCategorias(): Promise<string[]> {
    return [...new Set(this.productos.map((producto) => producto.categoria))]
  }
}

export const productoRepository = new ProductoRepository()
