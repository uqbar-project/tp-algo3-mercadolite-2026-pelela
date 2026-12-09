import type { Valoracion } from '../../domain/producto'
import { formatearFecha } from '../helpers'

export class ReseniaDetalle {
  resenia!: Valoracion

  get fecha(): string {
    return formatearFecha(this.resenia.fecha)
  }
}
