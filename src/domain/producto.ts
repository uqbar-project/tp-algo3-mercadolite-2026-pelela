var lastId = 1

export class Producto {
  id: number
  valoraciones: Valoracion[] = []

  // biome-ignore lint/complexity/useMaxParams: El constructor conserva los atributos del producto en el dominio.
  constructor(
    public nombre: string,
    public precio: number,
    public categoria: string,
    public stock: number,
    public descripcion: string = '',
    public imagenes: string[] = [],
    public descuentoPorcentaje: number = 0,
    public sku: string = '',
    public semanasDisponibilidad: number = 0,
    public tieneDevolucion: boolean = true,
    public cantidadMinimaPedido: number = 1,
  ) {
    this.id = lastId++
  }

  get precioConDescuento(): number {
    return this.precio * (1 - this.descuentoPorcentaje / 100)
  }

  get tieneDescuento(): boolean {
    return this.descuentoPorcentaje > 0
  }

  get promedioValoraciones(): number | undefined {
    if (this.valoraciones.length === 0) {
      return undefined
    }
    const suma = this.valoraciones.reduce(
      (acumulador, valoracion) => acumulador + valoracion.calificacion,
      0,
    )
    return suma / this.valoraciones.length
  }

  get cantidadValoraciones(): number {
    return this.valoraciones.length
  }

  get precioNormal(): number {
    return this.precio / (1 - this.descuentoPorcentaje / 100)
  }

  get imagen(): string {
    return this.imagenes[0]
  }
}

export class Valoracion {
  // biome-ignore lint/complexity/useMaxParams: El constructor conserva los atributos de la valoración en el dominio.
  constructor(
    public fecha: Date,
    public comentario: string,
    public calificacion: number,
    public usuario: string,
  ) {}
}
